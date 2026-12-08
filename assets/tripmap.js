/* Tripufas: the map shared by every trip.
 * MapLibre GL with CARTO vector styles (Voyager / Dark Matter), AWS Terrain Tiles relief
 * and 3D buildings. None of these needs an API key.
 * Coordinates are always [lat, lon], like the rest of the app.
 *
 *   const m = new TripMap(el, {dark, center, labels, onFail, onReady});
 *     labels: {to3d, to2d} button tooltips (English by default)
 *   m.fit(points, {top, right, bottom, left});
 *   m.setRoute(points, real);           // real=false draws a dashed placeholder (straight lines)
 *   m.setPins([{at, html, cls, label, open, z, onClick}]);  // cls becomes the class tm-<cls>
 *   m.setCar(at);  m.panTo(at, animate);  m.contains(at, margin);  m.setDark(bool);  m.resize();
 */
(function () {
  const STYLES = {
    light: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
    dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  };
  const DEM = {
    type: 'raster-dem',
    tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
    encoding: 'terrarium',
    tileSize: 256,
    maxzoom: 14,
    attribution: 'Terrain: <a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">AWS Terrain Tiles</a>',
  };
  const THEME = {
    light: {
      sky: { 'sky-color': '#c9dfec', 'horizon-color': '#f3f1ec', 'fog-color': '#f3f1ec', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.8, 'fog-ground-blend': 0.8, 'atmosphere-blend': 0 },
      shade: { 'hillshade-shadow-color': '#6b6455', 'hillshade-highlight-color': '#ffffff', 'hillshade-accent-color': '#8a8170', 'hillshade-exaggeration': 0.35 },
      buildings: '#eee7db', route: '#e08a35', casing: '#ffffff',
    },
    dark: {
      sky: { 'sky-color': '#0d1620', 'horizon-color': '#1d232a', 'fog-color': '#15191d', 'sky-horizon-blend': 0.6, 'horizon-fog-blend': 0.8, 'fog-ground-blend': 0.8, 'atmosphere-blend': 0 },
      shade: { 'hillshade-shadow-color': '#000000', 'hillshade-highlight-color': '#4a4a46', 'hillshade-accent-color': '#000000', 'hillshade-exaggeration': 0.45 },
      buildings: '#2b2b2b', route: '#eba25a', casing: '#111111',
    },
  };
  const PITCH = 60, EXAGGERATION = 1.4, KEY = 'tripufas-map-3d';
  const ll = (p) => [p[1], p[0]];
  const read3d = () => { try { return localStorage.getItem(KEY) !== '0'; } catch (e) { return true; } };
  const save3d = (on) => { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {} };
  const reduce = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Extrudes the style's own building footprints (CARTO's layer is called "building").
  function addBuildings(map, color) {
    const layers = map.getStyle().layers;
    if (layers.some((l) => l.type === 'fill-extrusion')) return;
    const isFoot = (l) => l.type === 'fill' && (l['source-layer'] === 'building' || l['source-layer'] === 'buildings');
    const flat = layers.find(isFoot);
    if (!flat) return;
    for (const l of layers) if (l.id === 'building-top') map.setLayoutProperty(l.id, 'visibility', 'none');
    const h = ['max', ['coalesce', ['get', 'render_height'], ['get', 'height'], 9], 4];
    const idx = layers.findLastIndex ? layers.findLastIndex(isFoot) : layers.indexOf(flat);
    map.addLayer({
      id: 'tm-buildings', type: 'fill-extrusion', source: flat.source, 'source-layer': flat['source-layer'], minzoom: 14,
      paint: {
        'fill-extrusion-color': color,
        'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 14, 0, 15.5, h],
        'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], ['get', 'min_height'], 0],
        'fill-extrusion-vertical-gradient': true,
      },
    }, layers[idx + 1] && layers[idx + 1].id);
  }

  // First road/building layer: the hillshade goes underneath it.
  const below = (map) => {
    const ls = map.getStyle().layers;
    const l = ls.find((x) => /road|tunnel|bridge|building|aeroway/.test(x.id)) || ls.find((x) => x.type === 'symbol');
    return l && l.id;
  };

  class Toggle3d {
    constructor(tm) { this.tm = tm; }
    onAdd() {
      const box = document.createElement('div');
      box.className = 'maplibregl-ctrl maplibregl-ctrl-group tm-3d';
      const b = document.createElement('button');
      b.type = 'button';
      b.addEventListener('click', () => this.tm.set3d(!this.tm.is3d));
      box.appendChild(b);
      this.btn = b;
      this.sync();
      return box;
    }
    sync() {
      if (!this.btn) return;
      const on = this.tm.is3d;
      this.btn.textContent = on ? '2D' : '3D';
      const L = this.tm.labels;
      this.btn.title = this.btn.ariaLabel = on ? L.to2d : L.to3d;
    }
    onRemove() {}
  }

  class TripMap {
    constructor(el, o = {}) {
      this.o = o;
      this.dark = !!o.dark;
      this.is3d = read3d();
      this.route = null;
      this.pins = [];
      this.car = null;
      this.ready = false;
      this.labels = { to3d: 'Show the map in 3D, with relief', to2d: 'Show the flat map', ...(o.labels || {}) };
      if (typeof maplibregl === 'undefined') throw new Error('MapLibre did not load');
      const map = (this.map = new maplibregl.Map({
        container: el,
        style: STYLES[this.dark ? 'dark' : 'light'],
        center: o.center ? ll(o.center) : [0, 30],
        zoom: o.center ? 9 : 1.5,
        pitch: this.is3d ? PITCH : 0,
        maxPitch: 75,
        attributionControl: false,
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        fadeDuration: 150,
      }));
      map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
      this.toggle = new Toggle3d(this);
      map.addControl(this.toggle, 'top-right');
      // Licences (OSM ODbL, CARTO) require attribution on the map: keep it as a
      // collapsed (i) button with a link to the full credits page.
      map.addControl(new maplibregl.AttributionControl({ compact: true, customAttribution: o.creditsLink || '' }), 'top-right');
      // MapLibre opens the compact attribution on start; start it collapsed instead.
      const collapse = () => el.querySelectorAll('.maplibregl-compact-show').forEach((n) => { n.classList.remove('maplibregl-compact-show'); n.setAttribute('open', ''); });
      collapse(); map.once('load', collapse);
      map.on('style.load', () => this._decorate());
      map.on('pitchend', () => {
        // Tilting by hand (two fingers / right drag) also counts as 3D.
        const on = map.getPitch() > 5;
        if (on !== this.is3d) { this.is3d = on; save3d(on); this._terrain(); this.toggle.sync(); }
      });
      // If the style never arrives (offline, blocked), the app falls back to its drawn map.
      const fail = () => { if (!this.ready && !this.failed) { this.failed = true; o.onFail && o.onFail(); } };
      map.on('error', (e) => { if (!this.ready && e && e.error && !/terrarium|elevation/.test(String(e.error.url || e.error.message || ''))) fail(); });
      this._t = setTimeout(fail, 15000);
      map.once('load', () => { clearTimeout(this._t); this.ready = true; o.onReady && o.onReady(); });
    }

    _decorate() {
      const map = this.map, th = THEME[this.dark ? 'dark' : 'light'];
      if (!map.getSource('tm-dem')) map.addSource('tm-dem', DEM);
      if (!map.getSource('tm-shade')) map.addSource('tm-shade', { ...DEM, attribution: undefined });
      map.addLayer({ id: 'tm-hillshade', type: 'hillshade', source: 'tm-shade', paint: th.shade }, below(map));
      addBuildings(map, th.buildings);
      map.setLight({ anchor: 'viewport', color: '#ffffff', intensity: 0.3, position: [1.2, 200, 35] });
      if (map.setSky) map.setSky(th.sky);
      map.addSource('tm-route', { type: 'geojson', data: this._routeData() });
      map.addLayer({ id: 'tm-route-case', type: 'line', source: 'tm-route', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': th.casing, 'line-width': 7, 'line-opacity': 0.8 } });
      map.addLayer({ id: 'tm-route', type: 'line', source: 'tm-route', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': th.route, 'line-width': 4 } });
      this._routeStyle();
      this._terrain();
    }

    _terrain() {
      if (!this.map.getSource('tm-dem')) return;
      try { this.map.setTerrain(this.is3d ? { source: 'tm-dem', exaggeration: EXAGGERATION } : null); } catch (e) {}
    }

    set3d(on) {
      this.is3d = on; save3d(on); this._terrain(); this.toggle.sync();
      const d = reduce() ? 0 : 800;
      this.map.easeTo(on ? { pitch: PITCH, duration: d } : { pitch: 0, bearing: 0, duration: d });
    }

    setDark(dark) {
      if (!!dark === this.dark) return;
      this.dark = !!dark;
      this.map.setStyle(STYLES[this.dark ? 'dark' : 'light'], { diff: false });
    }

    _routeData() {
      return { type: 'FeatureCollection', features: this.route && this.route.pts.length > 1 ? [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: this.route.pts.map(ll) } }] : [] };
    }
    _routeStyle() {
      const map = this.map;
      if (!map.getLayer('tm-route')) return;
      const real = !this.route || this.route.real;
      map.setPaintProperty('tm-route', 'line-dasharray', real ? [1, 0] : [1.5, 2]);
      map.setPaintProperty('tm-route', 'line-width', real ? 4 : 3);
      map.setPaintProperty('tm-route-case', 'line-opacity', real ? 0.8 : 0);
    }
    setRoute(pts, real) {
      this.route = { pts: pts || [], real: real !== false };
      const s = this.map.getSource('tm-route');
      if (s) { s.setData(this._routeData()); this._routeStyle(); }
    }

    setPins(list) {
      this.pins.forEach((m) => m.remove());
      this.pins = (list || []).map((p) => {
        const el = document.createElement('div');
        el.className = 'tm-pin' + (p.cls ? ' tm-' + p.cls : '');
        el.innerHTML = '<div class="tm-dot">' + (p.html || '') + '</div>' + (p.label ? '<div class="tm-label"></div>' : '');
        if (p.label) el.querySelector('.tm-label').textContent = p.label;
        if (p.open) el.classList.add('tm-open');
        if (p.z) el.style.zIndex = p.z;
        if (p.onClick) { el.style.cursor = 'pointer'; el.addEventListener('click', (e) => { e.stopPropagation(); p.onClick(); }); }
        return new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(ll(p.at)).addTo(this.map);
      });
    }

    setCar(at) {
      if (!this.car) {
        const el = document.createElement('div');
        el.className = 'tm-car';
        el.style.zIndex = 900;
        this.car = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(ll(at)).addTo(this.map);
      } else this.car.setLngLat(ll(at));
    }

    fit(pts, pad) {
      if (!pts || !pts.length) return;
      const b = new maplibregl.LngLatBounds();
      pts.forEach((p) => b.extend(ll(p)));
      const c = this.map.getContainer();
      const p = { top: 24, right: 24, bottom: 24, left: 24, ...(pad || {}) };
      // Keep the padding sane on small screens.
      p.top = Math.min(p.top, c.clientHeight * 0.4); p.bottom = Math.min(p.bottom, c.clientHeight * 0.3);
      try { this.map.fitBounds(b, { padding: p, maxZoom: 14, duration: 0, pitch: this.is3d ? PITCH : 0 }); } catch (e) {}
    }

    // Is it on screen, with a margin given as a fraction of the map size?
    contains(at, margin = 0) {
      const c = this.map.getContainer(), w = c.clientWidth, h = c.clientHeight;
      const p = this.map.project(ll(at));
      return p.x >= w * margin && p.x <= w * (1 - margin) && p.y >= h * margin && p.y <= h * (1 - margin);
    }
    panTo(at, animate) { this.map.panTo(ll(at), { duration: animate && !reduce() ? 500 : 0 }); }
    resize() { this.map.resize(); }
    remove() { clearTimeout(this._t); try { this.map.remove(); } catch (e) {} }
  }

  window.TripMap = TripMap;
})();
