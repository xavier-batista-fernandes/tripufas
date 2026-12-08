# Tripufas

App das nossas viagens, publicada no GitHub Pages:
https://xavier-batista-fernandes.github.io/tripufas/

Uma só app estática (sem build). O código é comum a todas as viagens; cada viagem é só um ficheiro de dados.

| Ficheiro | O que é |
| --- | --- |
| `index.html` | Estrutura da app: cabeçalho, breadcrumbs, lista de viagens e o ecrã de uma viagem |
| `core.js` | Arranque: tema, breadcrumbs, lista de viagens e carregamento de `?v=<nome>` |
| `app.js` | Motor de uma viagem: dias, passos, mapa, reservas, orçamento e checklist |
| `styles.css` | Estilo (tema claro e escuro) |
| `viagens/index.js` | Lista das viagens |
| `viagens/<nome>.js` | Dados de uma viagem |
| `assets/` | Logotipo e ícones |

## Endereços

- Lista de viagens: `/tripufas/`
- Uma viagem: `/tripufas/?v=acores-2027` (secções: `#roteiro`, `#reservas`, `#orcamento`, `#checklist`)
- `/tripufas/acores-2027/` redireciona para o endereço novo.

## Acrescentar uma viagem

1. Copiar `viagens/acores-2027.js` para `viagens/<nome>.js` e mudar os dados: `slug` (igual ao nome do ficheiro), `title`, `start`, `end`, `people`, `countries` e `etapas`.
2. Cada etapa é um sítio (`nome`, `pais`, `regiao`, `cidade`), com a base onde se dorme (`base.q` tem de existir em `places`) e a lista de dias (`dias`), cada um com as suas paragens (`s`).
3. Juntar o nome em `viagens/index.js`.
4. Fazer push para `main`: o workflow `.github/workflows/pages.yml` publica o site.

Usar sempre caminhos relativos, porque o site vive num subcaminho (`/tripufas/`).

## Ver no computador

```sh
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Privacidade

O repositório é público e o site também. Não pôr aqui números de confirmação, NIF, moradas, dados de cartões nem documentos.
