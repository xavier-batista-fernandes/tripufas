# Tripufas

App das nossas viagens, publicada no GitHub Pages:
https://xavier-batista-fernandes.github.io/tripufas/

Cada viagem é uma pasta com uma app estática (sem build). A página inicial (`index.html`) lista as viagens a partir de `trips.js`.

| Viagem | Pasta |
| --- | --- |
| Açores, Portugal 2027 (São Miguel, 20–27 fev) | [`acores-2027/`](acores-2027/) |

## Acrescentar uma viagem

1. Criar uma pasta nova, por exemplo `japao-2028/`, com um `index.html` (pode começar como cópia de `acores-2027/` e mudar o `data.js`).
2. Juntar uma entrada em `trips.js` com `slug` igual ao nome da pasta.
3. Fazer push para `main`: o workflow `.github/workflows/pages.yml` publica o site.

Usar sempre caminhos relativos (`styles.css`, `../`), porque o site vive num subcaminho (`/tripufas/`).

## Ver no computador

```sh
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Privacidade

O repositório é público e o site também. Não pôr aqui números de confirmação, NIF, moradas, dados de cartões nem documentos.
