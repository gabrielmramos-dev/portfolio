# Design do portfólio

Este arquivo é a fonte única das decisões visuais. Toda página e todo componente usam os tokens daqui. Mudou uma decisão, muda este arquivo primeiro.

Estado: **direção "mescla" (editorial quente + roxo do LinkedIn) na branch `design/mescla-c-animacoes`.**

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
| Interface e subtítulos (h3 para baixo) | Schibsted Grotesk (variável) | grotesk neutro |
| Marca, títulos de página e de seção (h1, h2) e texto longo do blog | Newsreader (variável) | a voz editorial do site: h1 em peso 330, h2 em 480 e a marca em 500 |
| Dados, código e rótulo técnico | JetBrains Mono | valores, trechos de código, tabelas de dados e o rótulo técnico acima do título; `font-variant-numeric: tabular-nums` |

Verificar licença e disponibilidade de cada pacote na instalação. Se alguma não servir, a troca acontece aqui, e não na página.

Escala (px): 14 / 16 / 18 / 22 / 30 / 44. Texto corrido em 16 com entrelinha de 1,55; texto de blog em 18 com 1,65. Largura de linha de no máximo 68 caracteres.

Regras:

- Rótulos em sentence case. Sem rótulo acima de conteúdo que dispensa rótulo.
- Exceção única: o **rótulo técnico** (`.kicker`), em mono, caixa-alta espaçada e roxo, acima do título da Home. Ele diz a stack ("Back-end · C# · .NET"), então é informação, não enfeite. É o mesmo rótulo do banner do LinkedIn.
- Sem palavra de destaque em itálico ou cor dentro de um título.
- Hierarquia: uma linha de apoio nunca pesa mais que o título acima dela. A linha de empresa e período abaixo de um h2 usa peso 500, não bold.
- Duas vozes, com papéis fixos: serifa para a marca e os títulos (h1, h2); sans para a interface, os subtítulos (h3) e o texto. O h3 fica em 16–18 px e 600, sempre menor que o h2.

## Forma e espaço

- **Unidade de espaço:** 4 px; passos de 4, 8, 12, 16, 24, 32, 48, 64.
- **Raio:** 2 px em controles; 0 em tabelas e figuras. Um único valor, sem exceção por hierarquia.
- **Sombra, gradiente e textura de fundo:** não usar.
- **Bordas:** 1 px, só onde indicam estrutura.

## Layout

Coluna de leitura de 720 px, alinhada à esquerda. Uma coluna lateral de 220 px no desktop.

```
DESKTOP
┌ lateral ──────┬ conteúdo ─────────────────────────────┐
│ Gabriel Ramos │ Gabriel Ramos                         │
│ Developer     │ Desenvolvedor Back-end .NET           │
│ Intern        │ Desenvolvedor .NET · APIs, ...     │
│               │                                       │
│ Projetos      │ Projetos                              │
│ Experiência   │ ─────────────────────────────────     │
│ Formação      │ sp156-mcp   v0.2.0        C#, .NET    │
│ Blog          │ ─────────────────────────────────     │
│               │ SinalCerto  v1.0.0        RN, TS      │
│               │                                       │
│ PT / EN       │                                       │
│ Tema: escuro  │                                       │
└───────────────┴───────────────────────────────────────┘

MOBILE: barra superior com o nome e o botão de menu; o alternador de tema
e o de idioma ficam no rodapé da página.
```

- **Navegação:** só texto, sem ícones. Os ícones eram decorativos.
- **Alternador de tema:** no fim da coluna lateral (desktop) e no rodapé (mobile). Segue `prefers-color-scheme` na primeira visita, guarda a escolha com `try/catch` e define o tema antes da primeira renderização, para não piscar.
- **Idioma:** o alternador PT/EN continua ao lado do tema.

## Componentes

**Marca.** Um wordmark em texto: "Gabriel Ramos" em Newsreader, peso 500, a mesma voz dos títulos, com o cargo abaixo em sans. Sem foto e sem logotipo desenhado.

**Índice de projetos (home).** Uma tabela, não cartões: nome, estado, tecnologias principais e um link para o estudo de caso. Em telas estreitas, cada linha empilha. Os cartões de navegação da home saem, porque repetem o menu.

**Estudo de caso.** Estrutura fixa: figura, problema, decisões, limites, resultado, tecnologias. Os limites têm uma barra lateral de 2 px em `--warn`, o que marca a diferença entre decisão e limite.

**Destaque do título.** Barra vertical de 2 px em `--link` à esquerda do rótulo técnico e do título da Home, como no banner do LinkedIn. Só ali; a barra de `--warn` dos limites continua sendo a única outra.

**Figura de dados.** Barras horizontais com rótulo direto e valores em texto, na cor `--link`. A tabela equivalente fica acessível para leitor de tela. O gráfico do sp156-mcp (linhas repetidas, status e temas) continua, restilizado.

**Atividade no GitHub.** Mapa de contribuições em uma rampa de `--link`, sem verde. Lista de eventos como linhas de tabela. Só repositórios em destaque.

**Tecnologias.** Texto corrido separado por vírgulas, sem chips.

**Botões e links.** Link é sublinhado (o sublinhado fica mais forte no hover). Títulos de post que são links ganham um sublinhado que varre da esquerda. Botão tem borda de `--border-strong` e foco visível de 2 px. Item ativo da navegação tem barra de 2 px em `--link`.

## Movimento

Movimento só quando informa ou responde. Uma curva para tudo: `--ease: cubic-bezier(0.22, 1, 0.36, 1)` (desacelera no fim, sem quicar). Durações entre 120 e 700 ms. Nada em loop infinito.

| Onde | O quê | Quando |
|---|---|---|
| Topo da Home | barra roxa se desenha; o rótulo técnico "decifra" letra por letra; as duas linhas do título sobem e ganham foco | ao abrir a Home; o efeito de decifrar só na primeira vez da sessão |
| Links | sublinhado reforça (160 ms); título de post varre da esquerda | hover e foco |
| Gráfico do sp156-mcp | barras crescem da esquerda | ao entrar na tela (CSS `animation-timeline: view()`; sem suporte, aparecem prontas) |
| Atividade nos projetos | ponto verde pulsa duas vezes e para, se o commit tem até 14 dias | ao entrar na tela |
| Troca de página | o título do projeto no card vira o título do estudo de caso; o resto cruza em fade | navegação pelo `ClientRouter` |

Regras:

- O conteúdo nunca depende de animação para aparecer. Sem JavaScript ou sem suporte, tudo está no lugar.
- Leitor de tela lê o texto final, nunca o texto embaralhado (`aria-hidden` no efeito, texto real em `.sr-only`).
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

- **Objetivo:** ABNT NBR 17225:2025 e WCAG 2.2 nível AA, com eMAG e a Lei Brasileira de Inclusão (art. 63) como referência. Sem certificação: a página `/acessibilidade/` diz isso.
- **Preferências do leitor:** tamanho do texto (100, 115, 130 e 150%), alto contraste e movimento reduzido, guardados em `localStorage` (`a11y`) e aplicados no `<head>` antes da primeira renderização. O sistema (`prefers-contrast` e `prefers-reduced-motion`) define o valor inicial.
- **Texto em rem:** nenhum `font-size` em px. A página inteira acompanha o texto do navegador e a preferência do leitor.
- **Alto contraste:** todos os pares acima de 7:1, nos dois temas.
- **Libras:** o VLibras só carrega depois do clique do leitor.
- **Verificação:** `npm run a11y` (axe-core em 5 modos, reflow em 320 px, foco por teclado). O resultado entra em `src/data/a11y-report.ts`.
- **Não coberto por teste automático:** leitores de tela, outros navegadores e revisão por pessoas. Está declarado na página.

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
