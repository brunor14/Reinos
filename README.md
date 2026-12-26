# Reinos

Jogo de lógica para o navegador: coloque um rei em cada linha, coluna e reino colorido, sem que dois reis se encostem.

**Para jogar, abra o link do site na seção *About* deste repositório.**

![Tabuleiro 8×8 do Reinos com cinco reis posicionados](capa.png)

## O que tem

- Tabuleiros gerados na hora, de 5×5 a 12×12, sempre com solução única
- Quatro níveis, definidos pelo raciocínio que o tabuleiro exige
- Modo Extremo, sem nenhuma marcação: só de cabeça
- Pontuação por tempo e assertividade, com ranking no próprio aparelho
- Dicas que explicam a próxima dedução
- Link de desafio, para um amigo jogar o mesmo tabuleiro
- Funciona sem internet depois de instalado na tela inicial do celular

## Como funciona

O gerador sorteia os reis, faz os reinos crescerem ao redor deles e ajusta as fronteiras até que um resolvedor lógico consiga chegar à solução sem chutar. O nível é a técnica mais avançada de que esse resolvedor precisou.

| Nível | Raciocínio exigido |
|---|---|
| Fácil | Uma dedução direta por vez |
| Médio | Cruzar dois reinos, linhas ou colunas |
| Difícil | Cruzar três ou mais |
| Extremo | Supor um rei e achar a contradição |

Tudo em HTML, CSS e JavaScript puros, sem bibliotecas. O jogo está em `index.html`, e `sw.js` cuida do funcionamento sem internet.

## Créditos

Concepção, regras de jogo e testes: Bruno Cordeiro. Código escrito com o Claude, da Anthropic.

Inspirado na família de quebra-cabeças Star Battle e Queens. Fontes Alegreya Sans e Grenze Gotisch, sob a SIL Open Font License.
