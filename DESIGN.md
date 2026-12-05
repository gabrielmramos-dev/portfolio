# Design do portfólio

Este arquivo é a fonte única das decisões visuais. Toda página e todo componente usam os tokens daqui. Mudou uma decisão, muda este arquivo primeiro.

Estado: **coluna única sem menu (a home é o índice, como no paco.me) e movimento só onde não se repete, na branch `design/home-lista`.**

## Briefing

- **Assunto:** portfólio de um desenvolvedor .NET júnior (APIs, dados abertos e IA aplicada).
- **Público:** recrutadores e líderes técnicos, no Brasil agora e no exterior depois.
- **Função principal:** provar julgamento de engenharia em poucos minutos: o que foi decidido, por quê, o que foi medido e o que ainda não foi verificado.
- **Atributo de marca:** rigoroso.
- **Decisões do Gabriel:** temas escuro e claro, com alternador no fim da página; sem foto de perfil; o site mostra só trabalho de desenvolvimento (sem trajetória fora da área).

## Conceito

**O site é um documento de engenharia, com voz editorial.** Precisão em vez de enfeite: números exatos, tabelas, decisões com motivo e limites declarados. A marca vem da tipografia (título em serifa fina, rótulo técnico em mono), de neutros quentes e de um único roxo, o mesmo do LinkedIn e das imagens de compartilhamento. Site, LinkedIn e imagem OG precisam parecer da mesma pessoa.

O elemento memorável é o estudo de caso de cada projeto (problema, decisões, limites, resultado). Todo o resto fica quieto para que ele apareça.

## Princípios

1. **Dado antes de adjetivo.** Onde existe um número verificável, ele aparece. Onde não existe, o texto diz o que falta.
2. **Estrutura é informação.** Régua, borda, tabela e barra lateral só aparecem quando indicam algo (uma linha de tabela, um limite, uma figura). Nada decorativo.
3. **Os dois temas são de primeira classe.** O tema claro não é o escuro invertido: cada um tem seus valores, conferidos um a um.
4. **Uma cor com função.** Roxo só em links, dados, foco e na barra de destaque. Verde e âmbar só para estado. O resto é neutro.
5. **Calma, não parada.** Sem gradiente, sombra, brilho, vidro nem textura de fundo. Movimento existe quando informa ou responde (ver Movimento), nunca em loop.

## Cores

Neutros quentes (puxam para o amarelo-terra, não para o azul) e um roxo. Sem terracota: é a cor de marca da Anthropic, referência de estilo e não de identidade. Sem verde ácido.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | `#FAF9F5` | `#141413` | fundo da página |
| `--surface` | `#FFFFFF` | `#1C1B19` | figuras e blocos de dados |
| `--text` | `#141413` | `#F0EEE6` | texto principal |
| `--muted` | `#5E5A51` | `#A8A49A` | texto secundário |
| `--border` | `#DCD8CD` | `#2F2E2A` | réguas de tabela e listas |
| `--border-strong` | `#87816F` | `#78746A` | bordas de controles interativos |
| `--link` | `#6D28D9` | `#B197FC` | links, valores de dados, foco, barra de destaque e rótulo técnico |
| `--ok` | `#166534` | `#86D6A4` | estado positivo (ex.: "concluído") |
| `--warn` | `#8A4B00` | `#E0A24C` | limite ou ressalva |

Alto contraste: `--link` vira `#4C1D95` (claro) e `#D4C4FF` (escuro); todos os pares passam de 7:1.

Contraste calculado (WCAG), texto sobre `--bg`:

| Token | Claro | Escuro |
|---|---|---|
| `--text` | 17,5:1 | 15,9:1 |
| `--muted` | 6,5:1 | 7,4:1 |
| `--link` | 6,7:1 | 7,6:1 |
| `--ok` | 6,8:1 | 10,7:1 |
| `--warn` | 6,5:1 | 8,3:1 |
| `--border-strong` (controles, mínimo 3:1) | 3,7:1 | 4,0:1 |

`--border` (1,4:1) só serve para réguas de apoio. Nunca é o único indicador de um controle.

## Tipografia

Três famílias, cada uma com um papel. Auto-hospedadas (pacotes `@fontsource-variable/*`), para não depender de CDN nem bloquear a renderização.

| Papel | Família | Observação |
|---|---|---|
| Interface, subtítulos e rótulos (h2 para baixo) | Schibsted Grotesk (variável) | grotesk neutro: h2 em 16 px e peso 500, h3 em 14 px, peso 500 e cor `--muted` |
| Marca, título de página (h1) e texto longo do blog | Newsreader (variável) | a voz editorial do site: h1 em 20 px e peso 500, igual ao nome na home |
| Dados, código e rótulo técnico | JetBrains Mono | valores, trechos de código, tabelas de dados e o rótulo técnico acima do título; `font-variant-numeric: tabular-nums` |

Verificar licença e disponibilidade de cada pacote na instalação. Se alguma não servir, a troca acontece aqui, e não na página.

Escala (px): 14 / 16 / 18 / 20, a mesma em todas as páginas, como no paco.me: o título não grita, a hierarquia vem de peso, cor e espaço. Texto corrido em 16 com entrelinha de 1,55; texto de blog em 18 com 1,65, linha de apoio do post em 18 e cor `--muted`, e os títulos dentro do post em 20 e 18 px, peso 600 (o h2 acima do texto, o h3 do tamanho do texto, em negrito). Nada abaixo de 14 px. Largura de linha de no máximo 68 caracteres.

Regras:

- Rótulos em sentence case. Sem rótulo acima de conteúdo que dispensa rótulo.
- Sem palavra de destaque em itálico ou cor dentro de um título.
- Hierarquia: uma linha de apoio nunca pesa mais que o título acima dela. A linha de empresa e período abaixo de um h2 usa peso 400: o nome da empresa se destaca só pela cor do texto.
- Duas vozes, com papéis fixos: serifa para a marca e o título de página (h1); sans para a interface, os títulos de seção (h2, h3) e o texto. As páginas internas usam a escala da home: h1 como o nome, h2 como o título de item da lista, h3 como o rótulo de seção.

## Forma e espaço

- **Unidade de espaço:** 4 px; passos de 4, 8, 12, 16, 24, 32, 48, 64.
- **Raio:** 2 px em controles; 0 em tabelas e figuras. Um único valor, sem exceção por hierarquia.
- **Sombra, gradiente e textura de fundo:** não usar.
- **Bordas:** 1 px, só onde indicam estrutura.

## Layout

Uma coluna de 640 px, centrada, em todas as páginas. Sem coluna lateral e sem menu. Referência: paco.me, onde a home é o índice e cada página interna só tem o caminho de volta.

```
HOME                                  PÁGINA INTERNA
┌──────── 640 px ────────┐            ┌──────── 640 px ────────────────────┐
│             PT/EN Tema │            │ ↰ Início                 PT/EN Tema│
│                        │            │                                     │
│ ▍Gabriel Ramos         │            │ Projetos (h1)                       │
│ ▍Developer Intern      │            │ ...                                 │
│                        │            │                                     │
│ bio em 2-3 linhas      │            │                                     │
│ GitHub LinkedIn ...    │            │                                     │
│                        │            │                                     │
│ Agora                  │            │                                     │
│ Projetos   Estudos de… │            │                                     │
│ Escrita    Todos os …  │            │                                     │
│ Formação               │            │                                     │
│ ───────────────────    │            │ ─────────────────────────────────── │
│ rodapé                 │            │ rodapé                              │
└────────────────────────┘            └─────────────────────────────────────┘
```

- **Linha do topo:** igual em todas as páginas, no mesmo lugar. À esquerda, o link de volta; à direita, os controles. Fica parada na troca de página.
- **Home:** é o índice do site. Não tem link de volta nem menu; cada seção leva à sua página.
- **Páginas internas:** só o link de volta para a página-mãe ("↰ Início"; no post, "↰ Blog"; no projeto, "↰ Projetos"), em itálico da Newsreader e `--muted`. Para o leitor de tela, o link diz "Voltar: Início".
- **Controles** (idioma e tema): na linha do topo, em todas as páginas, em texto pequeno `--muted`, sem borda; no hover a cor do texto muda e o traço dos links passa sob o texto, sem esmaecer o outro controle. O tema segue `prefers-color-scheme` na primeira visita, guarda a escolha com `try/catch` e é definido antes da primeira renderização, para não piscar.

## Componentes

**Marca.** Um wordmark em texto: "Gabriel Ramos" em Newsreader, peso 500, a mesma voz dos títulos, com o cargo abaixo em sans. Sem foto e sem logotipo desenhado.

**Home em lista.** Seções com rótulo pequeno em `--muted` (Agora, Projetos, Escrita, Formação) e itens de título mais uma linha. Projeto: nome, uma frase (`tagline`) e a data do último commit. Sem cartão, sem borda.

**Projetos.** `/projetos/` é uma lista no estilo da home (nome e `tagline`). Cada estudo de caso tem página própria (`/projetos/<id>/`, `/en/projects/<id>/`), que abre do começo, com imagem de compartilhamento e glossário só das siglas daquele projeto.

**Estudo de caso.** Estrutura fixa: figura, problema, decisões, limites, resultado, tecnologias. Os limites têm uma barra lateral de 2 px em `--warn`, o que marca a diferença entre decisão e limite.

**Destaque do nome.** Barra vertical de 2 px em `--link` à esquerda do nome na home, como no banner do LinkedIn. Só ali; a barra de `--warn` dos limites continua sendo a única outra.

**Figura de dados.** Barras horizontais com rótulo direto e valores em texto, na cor `--link`. A tabela equivalente fica acessível para leitor de tela. O gráfico do sp156-mcp (linhas repetidas, status e temas) continua, restilizado.

**Atividade no GitHub.** Mapa de contribuições em uma rampa de `--link`, sem verde. Lista de eventos como linhas de tabela. Só repositórios em destaque.

**Tecnologias.** Texto corrido separado por vírgulas, sem chips.

**Links.** Todo link tem um sublinhado apagado sempre visível (o link não depende só da cor). No hover, um traço cheio entra pela esquerda e, ao sair o mouse, sai pela direita. Títulos em lista, títulos de post e o link de volta não têm sublinhado em repouso: só o traço. Em listas (home, Projetos, Blog, rodapé), os outros itens esmaecem para 50% enquanto um está sob o mouse. Hover só com mouse (no toque o hover fica preso); o foco por teclado mostra o traço e não esmaece nada. No alto contraste, sublinhado nativo de 2 px e sem esmaecer. Foco visível de 2 px. A 404 segue o layout das listas, em português e inglês, porque o servidor não sabe o idioma de quem chegou.

## Movimento

Movimento limpo: curto, uma direção só (de baixo para cima, de fora para o foco), sem quicar e nunca em loop. Referência: Emil Kowalski, "7 Practical Animation Tips" e "You Don't Need Animations" (emilkowal.ski).

- Uma curva para tudo: `--ease: cubic-bezier(0.22, 1, 0.36, 1)` (ease-out forte: começa rápido, para devagar).
- Resposta a ação (hover, foco, troca de tema): até 250 ms.
- Entrada só na home e só quando o site abre (600 ms, cascata de 100 ms, como no paco.me). Navegar é ação repetida: sem cascata, só um fade cruzado curto da página inteira.
- Nada anima em ação repetida (navegar, filtrar posts, trocar idioma).

| Onde | O quê | Quando |
|---|---|---|
| Abertura (primeira visita) | o "g" do favicon é escrito à mão em roxo, em três traços (~2 s), fica parado 350 ms e some (420 ms); clique ou tecla pula | só na primeira visita, na home, lembrada em `localStorage`; nunca com movimento reduzido nem sem `localStorage` |
| Entrada da home | blocos sobem 10 px e ganham opacidade, em cascata (600 ms, 100 ms entre blocos) | só quando o site abre na home, depois da abertura se houver; não se repete ao voltar para ela |
| Barra do nome (home) | a barra roxa se desenha de cima para baixo | junto com a entrada da home |
| Troca de página | a linha do topo fica parada; o conteúdo antigo some em 120 ms e o novo sobe 6 px enquanto aparece (260 ms), em fade cruzado | navegação pelo `ClientRouter` |
| Título do projeto | o nome na lista vira o título do estudo de caso | da home ou da lista de Projetos para a página do projeto |
| Links | traço entra pela esquerda e sai pela direita (320 ms) | hover (só com mouse) e foco |
| Listas | os outros itens esmaecem para 50% (200 ms) | hover (só com mouse) |
| Tema | as cores cruzam em fade (200 ms) | clique no alternador |
| Gráfico do sp156-mcp | barras crescem da esquerda | ao entrar na tela (CSS `animation-timeline: view()`; sem suporte, aparecem prontas) |
| Atividade nos projetos | ponto verde pulsa duas vezes e para, se o commit tem até 14 dias | ao entrar na tela |

Regras:

- O conteúdo nunca depende de animação para aparecer. Sem JavaScript ou sem suporte, tudo está no lugar.
- Só `transform`, `opacity` e `clip-path`: nada que mexa no layout.
- Movimento reduzido (preferência do leitor ou `prefers-reduced-motion`) desliga tudo.

## Texto

- Frases específicas ao trabalho. Teste: se serviria em qualquer outro portfólio, reescrever.
- Voz ativa, termos que quem lê entende, verbo no botão ("Baixar currículo", não "Enviar").
- Nenhum número sem fonte. Quando a fonte é o README de um repositório, o código aponta a seção (comentário no arquivo de dados).
- Português por padrão; inglês em `/en`.

## Verificação antes de qualquer merge

- [ ] Cores, fontes e espaços vêm dos tokens (nenhum valor solto).
- [ ] Os dois temas passam no contraste (tabela acima) e foram vistos em tela, em desktop e em celular.
- [ ] Nenhum "tell": gradiente, brilho, vidro, textura, rótulo em caixa-alta, palavra de destaque em título, cartões iguais em série, seta no fim de link.
- [ ] Foco visível e navegação por teclado em tudo.
- [ ] `prefers-reduced-motion` respeitado.
- [ ] Lighthouse mantém 100 em desempenho, acessibilidade, boas práticas e SEO.
- [ ] Sem link quebrado.

## Acessibilidade

- **Objetivo:** ABNT NBR 17225:2025 e WCAG 2.2 nível AA, com eMAG e a Lei Brasileira de Inclusão (art. 63) como referência. Sem página nem painel próprios: o site segue as preferências do sistema.
- **Preferências do sistema:** `prefers-contrast: more` liga o alto contraste e `prefers-reduced-motion` corta o movimento, aplicados no `<head>` antes da primeira renderização.
- **Texto em rem:** nenhum `font-size` em px. A página inteira acompanha o texto e o zoom do navegador.
- **Alto contraste:** todos os pares acima de 7:1, nos dois temas.
- **Verificação:** `npm run a11y` (axe-core em 4 modos: claro, escuro e alto contraste nos dois; reflow em 320 px; foco por teclado).
- **Não coberto por teste automático:** leitores de tela, outros navegadores e revisão por pessoas.

## Fora do escopo agora

- Logotipo desenhado.
- Screenshots e GIFs dos projetos (aguardam material do Gabriel).
- Conteúdo novo. O texto atual é preservado até o Gabriel mandar outro.

## Plano de implementação (um commit por passo)

1. Tokens, fontes auto-hospedadas e alternador de tema (sem flash).
2. Coluna lateral e rodapé: wordmark, navegação em texto, idioma e tema; remoção da foto e dos ícones.
3. Home: índice de projetos em tabela e remoção dos cartões de navegação.
4. Estudo de caso e figura de dados restilizados.
5. Atividade no GitHub, blog e páginas de experiência e formação.
6. Verificação: Lighthouse nos dois temas, links e capturas de tela.
