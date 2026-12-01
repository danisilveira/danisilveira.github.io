# Portfólio · Daniela Silveira

Site pessoal de Daniela Silveira, Analista de Processos e Inovação. HTML, CSS e JavaScript puros: sem build, sem dependências além das Google Fonts.

## Como abrir

Dois cliques em `index.html`. Para testar como num servidor, qualquer servidor estático na pasta serve (por exemplo `npx serve .`).

## Estrutura

```
index.html              conteúdo da página
css/styles.css          todo o estilo
js/base.js              funções comuns: currículo, faixa de habilidades, abrir e fechar os blocos
js/escritorio.js        cases 01 e 02: os dois boards, o painel de resultados e o cálculo do saving
js/comap.js             lab Comap: arquitetura de processos a partir do SIPOC
js/process-mining.js    lab de process mining: log fictício, mapa, variantes e desvios
js/saving-ia.js         lab da calculadora de saving de IA
assets/foto.jpg
assets/Daniela_Silveira_CV.pdf
```

`base.js` precisa ser carregado primeiro, porque define as funções que os outros usam (`$`, `F`, `RM`). Os demais são independentes entre si.

## Ordem da página

1. Topo, resumo e faixa de habilidades
2. Projetos de destaque, por empresa
3. Cases: 01 sistema de gestão, 02 painel de resultados e três cases técnicos (agente de documentação, coleta de SIPOC, status reports)
4. Labs: process mining, Comap e saving de IA
5. Ferramentas e contato

## Regras de conteúdo

- Tudo que é atribuído à Daniela (projetos, cases, currículo) é real. Dados de demonstração são sempre marcados como fictícios.
- Não inventar resultado, ferramenta ou número.
- Tom: primeira pessoa, direto, concreto. Nada de slogan.

## Antes de publicar

- Imagem de compartilhamento: `assets/og.png`, gerada a partir de `linkedin/og.html` (pasta fora do site).
