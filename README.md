# softwares-de-edicao-multimidia

Instalador de programas de edição multimídia e um curta de animação feito com eles.

## Instalar os programas

`sudo ./instalar.sh` (Ubuntu 24.04) instala editores de vídeo, animação, áudio e imagem, bibliotecas Python e vozes sintéticas em português.

## Curta: "Vingadores: O Último Amanhecer"

Final alternativo, feito por fã, em que os Vingadores vencem. Para gerar o vídeo (Full HD, cerca de 2min44):

    ./filme/renderizar.sh

O resultado fica em `filme/saida/filme.mp4`.

| Arquivo | Função |
|---|---|
| `filme/roteiro.py` | Falas de cada cena |
| `filme/vozes.py` | Vozes sintéticas dos personagens |
| `filme/tempo.py` | Duração das cenas e falas |
| `filme/filme.py` | Desenhos e animação |
| `filme/som.py` | Trilha e efeitos sonoros |

As vozes são sintéticas e não imitam atores nem dubladores. Obra não oficial e sem fins lucrativos; personagens pertencem à Marvel / Disney.

## Estúdio de Vídeos (HTML)

Baixe `estudio-de-videos.html` e abra no Chrome ou no Edge. Você escreve o roteiro, escolhe formato e estilo, cria as vozes e exporta o vídeo, em uma ou várias partes em sequência. As vozes precisam de internet na primeira vez.

Serve para qualquer assunto. O botão **Modelos** traz roteiros prontos: ferida e cicatrização em gente e animais, coração, planta, sistema solar, treino, reflexão, história de monstro e filme de heróis.

| No roteiro | Resultado |
|---|---|
| `CENA: academia` | Troca o cenário |
| `ANA (triste): Não consegui.` | Fala com expressão |
| `(LEO faz flexão)` | Animação com efeito sonoro |
| `MOSTRA: inflamação` | Ilustração explicativa com legendas |
| `A cobra pica a perna dele.` | Texto solto: a cena certa aparece sozinha (picada, veneno, corpo, sintomas, soro) |
| `MOSTRA: sol > água > chuva` | Sequência com setas |
| `DESENHO pistão: <svg>…</svg>` | Desenho próprio, animado por camadas; use com `MOSTRA: pistão` |

Para assuntos que o programa não desenha, **Modelos → Copiar pedido** gera um texto para o Claude ou outra IA escrever o roteiro já com os desenhos.

O código fica em `estudio/`; `python3 estudio/montar.py` gera o arquivo único.
