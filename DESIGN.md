# Design

Regras visuais da v1.0.

## Ideia

Página preta e calma. Cada app é um pôster impresso em pontos, com cor e desenho próprios.
A calma vem do fundo e do espaço; a força fica guardada dentro dos projetos.

## Tipografia

| Uso | Fonte | Tamanho | Linha |
|---|---|---|---|
| Nome do app no pôster | League Gothic, maiúsculas | Calculado: ocupa a largura, com teto de 50% da altura | 0,86 |
| Nome do app no fim do pôster ("Próximo") | League Gothic, maiúsculas | 64 a 150 px | 1 |
| Nome do app no card | League Gothic, maiúsculas | 64 px | 1 |
| Nome do app na barra | League Gothic, maiúsculas | 32 px (Devir: 44 px) | 1 |
| Frase do topo | Hanken Grotesk 600 | 30 a 52 px | 1,2 |
| Frase final | Hanken Grotesk 600 | 26 a 40 px | 1,2 |
| Título de seção nos detalhes | Hanken Grotesk 600 | 26 a 38 px | 1,2 |
| Texto de destaque | Hanken Grotesk 400 | 18 a 22 px | 1,4 |
| Texto | Hanken Grotesk 400 | 17 px | 1,55 |
| Situação e apoio | Hanken Grotesk 400 | 15 px | 1,55 |
| Meses do gráfico e escala no celular | Hanken Grotesk 400 | 13 px, o mínimo do site | 1 |

- League Gothic só em nome de app. Nunca em frase, botão ou título de seção.
- Títulos de seção da home ("Projetos", "No GitHub") são discretos: 17 px, peso 400, cor de apoio.

## Cores do site

| Nome | Valor | Uso | Contraste no fundo |
|---|---|---|---|
| Fundo | `#0b0b0b` | Página inteira | |
| Texto | `#eeeae1` | Texto principal | 16,4 |
| Apoio | `#a09c92` | Texto secundário | 7,2 |
| Papel | `#ece3d3` | Card do Devir, faixa do pôster, partículas | |
| Tinta | `#1b1a17` | Texto sobre papel | 13,7 sobre papel |
| Linha | `#262522` | Divisórias, só decorativas | |
| Bloco | `#1b1a18` | Item aberto na lista do Devir | |

Só tema escuro.

## Cores e desenho de cada app

O fundo do card e do pôster é um degradê vertical, do escuro para o médio.

| App | Desenho | Escuro | Médio | Cor | Destaque |
|---|---|---|---|---|---|
| Devir | Sete colunas, com hoje aceso | `#1b1a17` | `#2b2823` | `#ece3d3` | `#e2765a` |
| Lastro | Pilhas de moedas | `#231903` | `#7d570c` | `#f3bd3f` | `#fff0c2` |
| Seiva | O mesmo broto em três idades | `#0b2214` | `#2a6b40` | `#86d692` | `#ecf7b4` |
| Sépia | Quadro de película | `#28140a` | `#69391e` | `#eba676` | `#fbe2c4` |
| Entrelinha | Trecho marcado no texto | `#0d1535` | `#2d439a` | `#9db0ff` | `#ffe45c` |

- O card do Devir é a exceção: fundo papel, logo e print real. É o único app em uso e pesa mais.
- A cor do app aparece no nome, nos pontos, na barra e nas partículas em cima dele. Não vira cor de botão nem de link.

### Contraste medido (WCAG 2.2 AA)

| Par | Menor valor entre os apps | Exigido |
|---|---|---|
| Texto branco no tom médio do card | 6,4 (Seiva) | 4,5 |
| Nome do app no tom escuro | 8,6 (Sépia) | 3, texto grande |
| Nome do app no tom médio | 3,7 (Seiva) | 3, texto grande |
| Nome do app no fundo da página | 9,4 (Entrelinha) | 3, texto grande |

- Texto pequeno nunca usa a cor do app sobre o tom médio: lá ele é branco.
- O estágio está sempre escrito. Cor e desenho só reforçam.

### Verde do GitHub

| Nível | Valor | Contraste no fundo |
|---|---|---|
| 0 | `#1a1b19` | 1,1 (dia vazio) |
| 1 | `#2b7443` | 3,5 |
| 2 | `#3b9455` | 5,2 |
| 3 | `#58bd72` | 8,4 |
| 4 | `#9af0a5` | 14,4 |

Todo dia com contribuição passa dos 3,0 pedidos para elementos gráficos.

## Espaço e ritmo

- Largura: 1080 px na home, 1240 px nos detalhes do Devir.
- Margem lateral: 18 a 40 px.
- Entre seções: 72 a 120 px.
- Entre cards: 18 px. Entre barras: 38 px na vertical e 28 px na horizontal.
- Cantos: 4 px nos cards, como papel cortado; 8 a 12 px nas peças de interface do Devir; pílula só no botão "Fechar".
- Home: 3 colunas, com o Devir ocupando 2. Até 860 px, 2 colunas. Até 560 px, 1 coluna.
- Pôster: faixa de papel com 33% da largura, à esquerda. Até 720 px, o papel fica em cima e a divisão é horizontal, no meio das letras; desenho e texto ficam embaixo, na cor do app.
- Alvo de toque mínimo: 44 px.

## Movimento

| O que | Como | Duração |
|---|---|---|
| Abrir um app | O card cresce até a tela; os pontos se soltam e remontam o desenho | 850 ms, pontos em 1,5 s |
| Fechar | O caminho inverso, até o card | 640 ms |
| Nome no pôster | As letras sobem, uma a uma | 650 ms, 45 ms entre letras |
| Ir ao próximo app | Troca rápida e pontos que sobem | 220 ms e 1,25 s |
| Barras | Enchem até o estágio ao entrar na tela | 1,3 s |
| Lista do Devir | Troca sozinha a cada 5,5 s, com botão de pausar | 600 ms |
| Partículas | Finas, só perto do mouse, somem com ele parado | |

- Curva de abertura: `cubic-bezier(.75,0,.15,1)`. De entrada: `cubic-bezier(.2,.9,.2,1)`.
- A lista do Devir para com o mouse em cima, com foco de teclado ou no botão.
- Partículas nunca bloqueiam clique nem cobrem texto com força.
- **Com `prefers-reduced-motion`:** sem partículas, sem troca automática, sem animação ao abrir. Tudo aparece pronto.
- No celular não há rastro. Os pontos só saltam no toque.

## Teclado e leitor de tela

- Foco: contorno de 2 px na cor do texto, com 4 px de folga.
- Abrir um app leva o foco para ele; Esc fecha e devolve o foco ao card.
- Na lista do Devir, setas para cima e para baixo trocam o item.
- Desenhos, barras e partículas ficam fora do leitor de tela. A informação está no texto ao lado.

## Não fazer

- Cor viva, gradiente ou brilho sem ligação com um app. O verde do gráfico do GitHub é a única exceção.
- League Gothic fora dos nomes.
- Porcentagem de progresso.
- Print simulado de app no papel.
- Ícone inventado para app sem logo.

## A conferir na construção

- Fluidez em computador comum e no celular.
- Peso das fontes e das imagens.
- Contraste de novo, se alguma cor mudar.
