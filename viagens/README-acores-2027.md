# Volta a São Miguel (app)

App da viagem aos Açores, 20 a 27 de fevereiro de 2027. Cada dia é uma "lição" e cada paragem é um passo: a ilha mostra onde estás, o carro anda até à paragem seguinte e o painel da direita diz o que fazer.

## Abrir

Não precisa de instalar nada. Abre `index.html` no browser.

Para correr como servidor local (opcional):

```sh
python3 -m http.server 8000
# depois abrir http://localhost:8000
```

## Ficheiros

- `index.html`: estrutura da app e ícones.
- `styles.css`: estilo (tema claro e escuro).
- `app.js`: lógica: roteiro, mapa isométrico, reservas, orçamento e checklist.
- `data.js`: dados da viagem (dias, paragens, reservas, tarefas). É aqui que se mudam horas, sítios e preços.

## Atalhos

- `←` e `→`: passo anterior e seguinte
- `R`: repetir o dia
- `Espaço`: reproduzir ou pausar

A checklist e o dia escolhido ficam guardados no browser (localStorage).
