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
