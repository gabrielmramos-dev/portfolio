import type { Lang } from '../i18n/ui';

type Text = Record<Lang, string>;
type TextList = Record<Lang, string[]>;

export interface FlowNode {
  title: Text;
  detail?: Text;
  /** Tracejado: etapa planejada ou ainda em desenvolvimento. */
  planned?: boolean;
}

/** Figura que abre o estudo de caso: diagrama de fluxo, capturas de tela, imagem ou espaço reservado. */
export type ProjectFigure =
  | { kind: 'flow'; nodes: FlowNode[]; note?: Text; alt: Text }
  | { kind: 'shots'; shots: { src: string; alt: Text }[] }
  | { kind: 'image'; src: string; alt: Text }
  | { kind: 'placeholder'; alt: Text };

export interface Project {
  id: string;
  title: string;
  /** Selo ao lado do título (ex.: "Em andamento"). */
  badge?: Text;
  /** Cor do selo: `ok` para estado positivo (ex.: release). */
  badgeTone?: 'ok';
  summary: Text;
  /** Uma linha, para a lista da home. Resume o `summary`, sem fato novo. */
  tagline?: Text;
  problem: Text;
  decisions: TextList;
  /** O que NÃO está resolvido ou verificado. Cada item vem do README do repositório (ou do código, quando indicado). */
  limits: TextList;
  result: Text;
  tech: string[];
  /** Só quando o repositório é público. */
  githubUrl?: string;
  /** Página na Chrome Web Store. */
  store?: string;
  /** Sem figura quando a demo em vídeo já mostra o projeto (ex.: SinalCerto). */
  figure?: ProjectFigure;
  /** Links opcionais do estudo de caso. Só aparecem quando preenchidos. */
  demo?: string;
  apk?: string;
  video?: string;
  /** Capturas de tela adicionais. Quando existirem, substituem o espaço reservado. */
  screenshots?: { src: string; alt: Text }[];
  /** Espaço reservado enquanto não há captura de tela. O TODO ao lado descreve a captura necessária. */
  screenshotSlot?: { alt: Text };
  /** Imagem do card na página inicial. Sem ela, o card mostra a figura do estudo de caso. */
  cover?: { src: Text; width: number; height: number; alt: Text };
  /** Vídeo de demonstração no estudo de caso. A legenda descreve o conteúdo, para quem não vê o vídeo. */
  demoVideo?: { src: Text; poster: Text; width: number; height: number; caption: Text };
  featured?: boolean;
  /** Fora da lista pública por decisão editorial; o conteúdo fica guardado. */
  hidden?: boolean;
}

// Fonte dos fatos: README e código de cada repositório (conferidos em 2026-11-13).
// A ordem aqui é a ordem da home e da página de projetos.
export const projects: Project[] = [
  {
    id: 'sp156-mcp',
    title: 'sp156-mcp',
    badge: { pt: 'v0.2.0', en: 'v0.2.0' },
    badgeTone: 'ok',
    tagline: {
      pt: 'Servidor MCP que responde perguntas sobre os pedidos do SP156 a partir dos dados públicos.',
      en: 'MCP server that answers questions about SP156 requests from the public data.',
    },
    summary: {
      pt: 'Um servidor MCP não oficial que deixa um assistente de IA, como o Claude, responder perguntas sobre os pedidos feitos à central de atendimento da Prefeitura de São Paulo (SP156), a partir da planilha pública. Ele roda no computador de quem usa, sobre um banco sem endereços, e toda resposta vem com as ressalvas dos dados. Não tem vínculo com a Prefeitura nem com a Prodam.',
      en: 'An unofficial MCP server that lets an AI assistant, such as Claude, answer questions about the requests made to the São Paulo City Hall service center (SP156), based on the public spreadsheet. It runs on the user’s own computer, over a database without addresses, and every answer comes with the data caveats. It has no link to the City Hall or to Prodam.',
    },
    problem: {
      pt: 'Os dados abertos do SP156 vêm em planilhas XLSX enormes (742.904 linhas só no 1º trimestre de 2025). O objetivo é permitir que um assistente de IA responda perguntas agregadas sobre os pedidos, sempre com as ressalvas dos dados.',
      en: 'The SP156 open data comes as huge XLSX spreadsheets (742,904 rows in Q1 2025 alone). The goal is to let an AI assistant answer aggregate questions about the requests, always with the data caveats attached.',
    },
    decisions: {
      pt: [
        'Privacidade por esquema: o banco SQLite não tem colunas de endereço nem de coordenadas, e um teste verifica isso (ADR 0002).',
        'Sem deduplicação: não há ID de protocolo e 56,47% das linhas (419.529 de 742.904) repetem outra linha idêntica nas 10 colunas guardadas; só 323.375 combinações são distintas. A contagem é de linhas registradas, não de pessoas ou problemas (ADR 0003).',
        'Servidor MCP local, por stdio, com o banco aberto só para leitura e 3 ferramentas: descrever_dataset, contar_pedidos e tempo_ate_finalizar.',
        'Toda resposta traz as ressalvas dos dados no campo limitacoes, e grupos com menos de 5 pedidos vão para "outros (agrupados)".',
        'Entrada estrita: filtro com valor que não existe vira erro com sugestão, e parâmetro desconhecido é recusado.',
        'Escrita segura: a ingestão nunca sobrescreve o destino e grava em um arquivo temporário renomeado só no fim.',
        'Fluxo spec, testes e implementação, com 8 ADRs e CI no GitHub Actions.',
      ],
      en: [
        'Privacy by schema: the SQLite database has no address or coordinate columns, and a test checks it (ADR 0002).',
        'No deduplication: there is no protocol ID and 56.47% of rows (419,529 of 742,904) repeat another identical row across the 10 stored columns; only 323,375 combinations are distinct. Counts are of registered rows, not people or problems (ADR 0003).',
        'Local MCP server over stdio, with the database opened read-only and 3 tools: descrever_dataset, contar_pedidos and tempo_ate_finalizar.',
        'Every answer carries the data caveats in the limitacoes field, and groups with fewer than 5 requests go into "outros (agrupados)" (others, grouped).',
        'Strict input: a filter value that does not exist becomes an error with a suggestion, and an unknown parameter is rejected.',
        'Safe writes: ingestion never overwrites the destination and writes to a temporary file renamed only at the end.',
        'Spec, tests, then implementation, with 8 ADRs and CI on GitHub Actions.',
      ],
    },
    // Fonte: README, seções "O que NÃO está verificado" e "Limitações dos dados" (conferido em 2026-11-29, v0.2.0).
    limits: {
      pt: [
        'Tudo foi verificado em um único arquivo (1º trimestre de 2025): formato, colunas, valores e amostra de privacidade. Os outros trimestres ainda não foram ingeridos.',
        'Não há servidor hospedado: cada pessoa gera o próprio banco a partir da planilha e aponta o próprio cliente MCP para ele.',
        'Testado com processo real e JSON-RPC cru, e no Claude Code 2.1.325, onde só a ferramenta contar_pedidos foi chamada. A configuração do Claude Desktop não foi testada.',
        'A proteção de privacidade vem do esquema (a coluna de endereço não existe no banco). O teste de valores é uma amostra, não uma verificação exaustiva.',
        'O status é um retrato de data desconhecida. Pedidos de janeiro a março de 2025 ainda abertos meses depois mostram que o tempo até finalizar tem censura, então qualquer média desse tempo é enviesada.',
        'Os dados só registram solicitações feitas pela população. O volume de pedidos não mede os serviços executados nem os problemas existentes na cidade.',
      ],
      en: [
        'Everything was verified on a single file (Q1 2025): format, columns, values and the privacy sample. The other quarters have not been ingested yet.',
        'There is no hosted server: each person builds their own database from the spreadsheet and points their own MCP client at it.',
        'Tested with a real process and raw JSON-RPC, and in Claude Code 2.1.325, where only the contar_pedidos tool was called. The Claude Desktop setup was not tested.',
        'The privacy protection comes from the schema (the address column does not exist in the database). The value test is a sample, not an exhaustive check.',
        'The status is a snapshot of unknown date. Requests from January to March 2025 still open months later show that time-to-close is censored, so any average of that time is biased.',
        'The data only records requests made by the public. Request volume does not measure services performed or problems that exist in the city.',
      ],
    },
    result: {
      pt: 'v0.2.0: Marco 1 (ingestão do XLSX para SQLite, sem endereços) e Marco 2 (servidor MCP) concluídos. Na demonstração, com o 1º trimestre de 2025, Lixo e limpeza teve 79.632 pedidos, 62,6% deles de entulho e grandes objetos (49.827), e a mediana até finalizar foi de 2 dias (p90 de 5 dias, em 78.434 pedidos finalizados). Próximo passo, em andamento: Marco 3, ingerir os trimestres de 2020 em diante.',
      en: 'v0.2.0: Milestone 1 (XLSX ingestion into SQLite, without addresses) and Milestone 2 (MCP server) done. In the demo, with Q1 2025, the Lixo e limpeza (waste and cleaning) theme had 79,632 requests, 62.6% of them for debris and bulky items (49,827), and the median time to close was 2 days (p90 of 5 days, over 78,434 closed requests). Next step, in progress: Milestone 3, ingesting the quarters from 2020 onward.',
    },
    tech: ['C#', '.NET 10', 'MCP', 'SQLite', 'xUnit', 'ModelContextProtocol SDK', 'GitHub Actions'],
    githubUrl: 'https://github.com/gabrielmramos-dev/sp156-mcp',
    // Capa e demo vêm de docs/assets do repositório (capa.png e capa-en.png convertidas para WebP; demo.mp4 e demo-en.mp4 sem alteração).
    cover: {
      src: { pt: '/projects/sp156-capa.webp', en: '/projects/sp156-capa-en.webp' },
      width: 1280,
      height: 640,
      alt: {
        pt: 'Capa do sp156-mcp: 742.904 pedidos no 1º trimestre de 2025, 3 ferramentas MCP e mediana de 2 dias até finalizar em Lixo e limpeza, ao lado dos cinco temas mais pedidos.',
        en: 'sp156-mcp cover: 742,904 requests in Q1 2025, 3 MCP tools and a 2-day median time to close for Lixo e limpeza (waste and cleaning), next to the five most requested themes.',
      },
    },
    demoVideo: {
      src: { pt: '/projects/sp156-demo.mp4', en: '/projects/sp156-demo-en.mp4' },
      poster: { pt: '/projects/sp156-capa.webp', en: '/projects/sp156-capa-en.webp' },
      width: 1920,
      height: 1080,
      caption: {
        pt: 'Demonstração de 58 segundos, sem som, com respostas reais do servidor: o total de pedidos por status, os temas mais pedidos, o que mais se pede em Lixo e limpeza, o tempo até finalizar e as ressalvas que acompanham cada resposta.',
        en: '58-second demo, no sound, with real server answers: total requests by status, the most requested themes, what is most requested in Lixo e limpeza (waste and cleaning), time to close, and the caveats that come with every answer.',
      },
    },
    figure: {
      kind: 'flow',
      alt: {
        pt: 'Diagrama do pipeline: planilha XLSX do SP156, comando ingerir, banco SQLite sem endereços e o servidor MCP local que responde a um assistente de IA.',
        en: 'Pipeline diagram: SP156 XLSX spreadsheet, the ingest command, a SQLite database without addresses and the local MCP server that answers an AI assistant.',
      },
      nodes: [
        { title: { pt: 'Planilha XLSX do SP156', en: 'SP156 XLSX spreadsheet' }, detail: { pt: '742.904 linhas no 1º trimestre de 2025', en: '742,904 rows in Q1 2025' } },
        { title: { pt: 'Comando ingerir', en: 'Ingest command' }, detail: { pt: 'C#; descarta endereço e coordenadas', en: 'C#; drops address and coordinates' } },
        { title: { pt: 'Banco SQLite', en: 'SQLite database' }, detail: { pt: 'Gravado em arquivo temporário e renomeado só no fim', en: 'Written to a temporary file and renamed only at the end' } },
        { title: { pt: 'Servidor MCP', en: 'MCP server' }, detail: { pt: 'Local, por stdio: 3 ferramentas, respostas com as ressalvas', en: 'Local, over stdio: 3 tools, answers with the caveats' } },
      ],
    },
    featured: true,
  },
  {
    id: 'list-pdf-export-clickup',
    title: 'List PDF Export for ClickUp',
    badge: { pt: 'v1.2.1', en: 'v1.2.1' },
    badgeTone: 'ok',
    tagline: {
      pt: 'Extensão Chrome publicada que exporta listas do ClickUp em PDF localmente no navegador, sem backend.',
      en: 'Published Chrome extension that exports ClickUp lists to PDF locally in the browser, with no backend.',
    },
    summary: {
      pt: 'Uma extensão do Chrome que transforma uma lista do ClickUp em um relatório PDF. Ela consulta a API oficial do ClickUp direto do navegador e gera o arquivo ali mesmo, sem servidor intermediário. É um produto independente, sem vínculo com o ClickUp.',
      en: 'A Chrome extension that turns a ClickUp list into a PDF report. It calls the official ClickUp API straight from the browser and generates the file right there, with no server in between. It is an independent product, not affiliated with ClickUp.',
    },
    problem: {
      pt: 'Exportar listas do ClickUp em um PDF limpo, para compartilhar fora da ferramenta, costuma exigir planos pagos, processos manuais ou ferramentas externas que pedem acesso aos dados em servidores de terceiros.',
      en: 'Exporting ClickUp lists to a clean PDF, to share outside the tool, usually requires paid plans, manual work or external tools that ask for access to the data on third-party servers.',
    },
    decisions: {
      pt: [
        'Privacidade por arquitetura, sem backend: todo o processamento acontece no navegador de quem usa, sem envio de dados para servidor próprio e sem rastreamento.',
        'Extensão em Manifest V3, com pacote de cerca de 45 KiB.',
        'Integração com a API oficial do ClickUp, tratando a paginação e o rate limit dos endpoints.',
        'Interface em 5 idiomas: português (Brasil), inglês, espanhol, francês e alemão.',
        'Pagamentos com ExtensionPay e Stripe, política de privacidade publicada e declaração de comerciante (Trader) para conformidade na União Europeia.',
      ],
      en: [
        'Privacy by architecture, with no backend: all processing happens in the user’s browser, with no data sent to a server of mine and no tracking.',
        'Manifest V3 extension, with a package of about 45 KiB.',
        'Integration with the official ClickUp API, handling the pagination and the rate limit of its endpoints.',
        'Interface in 5 languages: Brazilian Portuguese, English, Spanish, French and German.',
        'Payments with ExtensionPay and Stripe, a published privacy policy and a Trader declaration for European Union compliance.',
      ],
    },
    limits: {
      pt: [
        'Depende diretamente da API oficial do ClickUp e dos limites de requisição impostos por ela.',
        'É um micro-produto independente, de nicho, com uma base pequena de usuários orgânicos.',
        'Funciona apenas em navegadores baseados em Chromium, pela Chrome Web Store.',
      ],
      en: [
        'It depends directly on the official ClickUp API and on the request limits it imposes.',
        'It is an independent, niche micro-product with a small base of organic users.',
        'It only works in Chromium-based browsers, through the Chrome Web Store.',
      ],
    },
    result: {
      pt: 'v1.2.1 publicada e aprovada na revisão oficial da Chrome Web Store, com usuários ativos orgânicos e o ciclo completo de publicação, internacionalização e cobrança em produção.',
      en: 'v1.2.1 published and approved in the official Chrome Web Store review, with active organic users and the full cycle of publishing, internationalization and billing in production.',
    },
    tech: ['Chrome Extension (Manifest V3)', 'JavaScript/TypeScript', 'ClickUp API', 'ExtensionPay', 'Stripe'],
    // Sem githubUrl: não há repositório público (conferido em 2026-12-17).
    store: 'https://chromewebstore.google.com/detail/list-pdf-export-for-click/mcgpcpghdocfgbmpbhffgbiehhjjbnpc',
    figure: {
      kind: 'flow',
      alt: {
        pt: 'Diagrama do fluxo: lista do ClickUp, API oficial do ClickUp, extensão que processa os dados no navegador e relatório PDF gerado localmente.',
        en: 'Flow diagram: ClickUp list, official ClickUp API, extension that processes the data in the browser and PDF report generated locally.',
      },
      nodes: [
        { title: { pt: 'Lista do ClickUp', en: 'ClickUp list' }, detail: { pt: 'A lista que a pessoa quer exportar', en: 'The list the user wants to export' } },
        { title: { pt: 'API oficial do ClickUp', en: 'Official ClickUp API' }, detail: { pt: 'Consultada direto do navegador, com paginação e rate limit tratados', en: 'Called straight from the browser, with pagination and rate limit handled' } },
        { title: { pt: 'Extensão (Manifest V3)', en: 'Extension (Manifest V3)' }, detail: { pt: 'Processa os dados no navegador, sem servidor intermediário', en: 'Processes the data in the browser, with no server in between' } },
        { title: { pt: 'Relatório PDF', en: 'PDF report' }, detail: { pt: 'Gerado localmente', en: 'Generated locally' } },
      ],
    },
    featured: true,
  },
  {
    id: 'sinalcerto-app',
    title: 'SinalCerto',
    badge: { pt: 'v1.0.0', en: 'v1.0.0' },
    badgeTone: 'ok',
    tagline: {
      pt: 'App que diz, hora a hora, se a internet da sua região deve estar boa.',
      en: 'App that tells you, hour by hour, whether the internet in your region should be good.',
    },
    summary: {
      pt: 'Um aplicativo que diz, em palavras simples, se a internet deve estar Boa, Regular ou Instável em cada hora do dia na sua região, para você escolher a melhor hora de uma chamada de vídeo ou de um envio de arquivo. Foi feito com foco em acessibilidade, num projeto em equipe da faculdade em que fui Product Owner e desenvolvedor.',
      en: 'An app that tells you, in plain words, whether the internet should be Good, Fair or Unstable at each hour of the day in your region, so you can pick the best time for a video call or a file upload. It was built with a focus on accessibility, in a university team project where I was Product Owner and developer.',
    },
    problem: {
      pt: 'Quem não entende de redes não sabe a melhor hora para uma chamada de vídeo, um envio de arquivo ou uma aula on-line. O app traduz a previsão de uma API em Boa, Regular ou Instável. Projeto integrador em equipe (Braz Cubas), no qual atuei como Product Owner e desenvolvedor.',
      en: 'People who do not know networks cannot tell the best hour for a video call, a file upload or an online class. The app turns an API forecast into Good, Fair or Unstable. Team capstone project (Braz Cubas), where I was Product Owner and developer.',
    },
    decisions: {
      pt: [
        'Contrato único de dados (ForecastSource) com três implementações: API real, previsão guardada no app e um fallback que usa a API e cai na previsão guardada quando ela não responde.',
        'Acessibilidade medida: status sempre em texto, forma e cor; contraste de todos os pares de cores testado nos modos claro e escuro; áreas de toque de 48 dp; VoiceOver testado no iPhone em todas as telas.',
        'Todos os textos do app em um glossário único, com um teste que impede termos técnicos fora da tela Sobre.',
        'CI no GitHub Actions rodando tipos, lint com regras de acessibilidade e testes a cada push.',
      ],
      en: [
        'Single data contract (ForecastSource) with three implementations: the real API, a forecast bundled in the app and a fallback that uses the API and drops to the bundled forecast when it does not answer.',
        'Measured accessibility: status always in text, shape and color; contrast of every color pair tested in light and dark modes; 48 dp touch targets; VoiceOver tested on iPhone on every screen.',
        'All app texts in a single glossary, with a test that blocks technical terms outside the About screen.',
        'CI on GitHub Actions running types, lint with accessibility rules and tests on every push.',
      ],
    },
    // Fonte: README, seção "Limitações" e tabela de requisitos.
    limits: {
      pt: [
        'A previsão vale para a região escolhida (um ponto de medição numa capital), não exatamente para o celular de quem usa. O app não mede a conexão: mostra uma estimativa que pode errar.',
        'Os dados da API cobrem só um dia (19 a 20/08/2026), então o app mostra sempre a data real e nunca chama a previsão de "agora".',
        'Jogos online ficou de fora: a API não tem essa atividade.',
        'O app ainda não foi testado em um aparelho Android, nem com o TalkBack.',
      ],
      en: [
        'The forecast applies to the chosen region (one measurement point in a capital city), not exactly to the user’s phone. The app does not measure the connection: it shows an estimate that can be wrong.',
        'The API data covers a single day (Aug 19 to 20, 2026), so the app always shows the real date and never calls the forecast "now".',
        'Online games was left out: the API has no such activity.',
        'The app has not yet been tested on an Android device, nor with TalkBack.',
      ],
    },
    result: {
      pt: 'Release v1.0.0 (29/10/2026), com APK para Android gerado pelo EAS. Limites declarados: o teste com TalkBack ainda está pendente e "jogos online" ficou de fora porque a API não oferece essa atividade.',
      en: 'Release v1.0.0 (Oct 29, 2026), with an Android APK built by EAS. Stated limits: TalkBack testing is still pending and "online games" was left out because the API does not offer that activity.',
    },
    tech: ['React Native', 'Expo SDK 58', 'TypeScript', 'Jest', 'GitHub Actions'],
    githubUrl: 'https://github.com/gabrielmramos-dev/sinalcerto-app',
    // APK: link do build no EAS, informado pelo Gabriel (também está no README do repositório).
    apk: 'https://expo.dev/accounts/gabrieldotech/projects/sinalcerto-app/builds/2f70c8da-5365-4854-8e0c-24f30ff5b2b8',
    // Demo gerada a partir do README e das capturas reais de docs/design/ (mesmo método da demo do sp156-mcp).
    demoVideo: {
      src: { pt: '/projects/sinalcerto-demo.mp4', en: '/projects/sinalcerto-demo-en.mp4' },
      poster: { pt: '/projects/sinalcerto-capa.webp', en: '/projects/sinalcerto-capa-en.webp' },
      width: 1920,
      height: 1080,
      caption: {
        pt: 'Demonstração de 66 segundos, sem som, com as telas reais do app: as categorias Boa, Regular e Instável, as telas Início, Atividades, Detalhes e Escolher local, a acessibilidade, a fonte de dados e os limites declarados.',
        en: '66-second demo, no sound, with the real app screens: the Good, Fair and Unstable categories, the Home, Activities, Details and Choose location screens, accessibility, the data source and the stated limits.',
      },
    },
    // Fluxo de dados do README: as telas leem de ForecastSource, que usa a API e cai na previsão guardada.
    figure: {
      kind: 'flow',
      alt: {
        pt: 'Diagrama do fluxo de dados: a Internet Quality API, a ForecastSource que cai na previsão guardada se a API não responder, as categorias Boa, Regular e Instável e as telas do app.',
        en: 'Data flow diagram: the Internet Quality API, the ForecastSource that falls back to the stored forecast if the API does not answer, the Good, Fair and Unstable categories and the app screens.',
      },
      nodes: [
        { title: { pt: 'Internet Quality API', en: 'Internet Quality API' }, detail: { pt: 'Versão 0.2.0: previsão por região e por hora', en: 'Version 0.2.0: forecast by region and hour' } },
        { title: { pt: 'ForecastSource', en: 'ForecastSource' }, detail: { pt: 'ApiSource; se a API não responder, MockSource com a previsão guardada', en: 'ApiSource; if the API does not answer, MockSource with the stored forecast' } },
        { title: { pt: 'Categorias', en: 'Categories' }, detail: { pt: 'Boa, Regular ou Instável, em texto, forma e cor', en: 'Good, Fair or Unstable, as text, shape and color' } },
        { title: { pt: 'Telas do app', en: 'App screens' }, detail: { pt: 'Início, Atividades, Detalhes, Escolher local e Sobre', en: 'Home, Activities, Details, Choose location and About' } },
      ],
    },
    featured: true,
  },
  {
    id: 'zelasp',
    title: 'ZelaSP',
    hidden: true,
    badge: { pt: 'Estudo de caso', en: 'Case study' },
    summary: {
      pt: 'Um sistema web em que a pessoa marca no mapa um problema de infraestrutura da cidade, com foto, e quem cuida da cidade acompanha e prioriza os pedidos. É um estudo de caso técnico.',
      en: 'A web system where a person marks a city infrastructure problem on the map, with a photo, and city managers track and prioritize the requests. It is a technical case study.',
    },
    problem: {
      pt: 'Aproximar moradores de São Paulo dos serviços municipais: o cidadão marca um problema geolocalizado no mapa, e gestores fazem a triagem e o acompanhamento. Estudo de caso técnico.',
      en: 'Bring São Paulo residents closer to city services: citizens pin a geolocated problem on the map, and managers triage and track it. Technical case study.',
    },
    decisions: {
      pt: [
        'Clean Architecture em quatro projetos (API, Application, Domain e Infrastructure), com dependências apontando para o domínio.',
        'Consultas geoespaciais nativas: coordenadas como Point do PostGIS (SRID 4326) e busca por raio com cálculo de distância no banco.',
        'Triagem com criticidade e setor responsável, protocolo no formato SP-AAAA-NNNN e alerta de SLA para pedidos abertos há mais de 7 dias.',
        'Painel de gestão protegido por JWT (8 h) e acompanhamento anônimo para o cidadão, por token guardado no navegador; foto obrigatória no registro.',
      ],
      en: [
        'Clean Architecture in four projects (API, Application, Domain and Infrastructure), with dependencies pointing to the domain.',
        'Native geospatial queries: coordinates as a PostGIS Point (SRID 4326) and radius search with distance computed in the database.',
        'Triage with severity and responsible department, protocol in the SP-YYYY-NNNN format and an SLA alert for requests open for more than 7 days.',
        'Management panel protected by JWT (8 h) and anonymous tracking for citizens through a token kept in the browser; photo required on submission.',
      ],
    },
    // Fonte: README, tabela de endpoints e seção "Sobre o Projeto".
    limits: {
      pt: [
        'É um estudo de caso técnico, não um serviço em produção.',
        'A listagem e a busca por raio de solicitações são públicas, sem autenticação. Só a triagem e a mudança de status exigem JWT.',
      ],
      en: [
        'This is a technical case study, not a production service.',
        'Listing and radius search of requests are public, with no authentication. Only triage and status changes require a JWT.',
      ],
    },
    result: {
      pt: 'Fluxo completo do reporte à triagem e ao acompanhamento, com API documentada em Swagger e frontend React com mapa Leaflet, rodando localmente via Docker Compose.',
      en: 'Complete flow from report to triage and tracking, with a Swagger-documented API and a React frontend with a Leaflet map, running locally through Docker Compose.',
    },
    // TODO(gabriel): o repositório não tem testes automatizados; vale adicionar alguns antes de destacar este projeto.
    tech: ['C#', '.NET 9', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'PostGIS', 'React', 'TypeScript', 'Leaflet'],
    githubUrl: 'https://github.com/gabrielmramos-dev/zelasp',
    // TODO(gabriel): captura de tela da interface (campo `screenshots`; ao preencher, o espaço reservado some).
    // Tire: o mapa de São Paulo com marcadores de reportes (Leaflet) ao lado do painel de triagem, com a lista de solicitações,
    // a criticidade e o setor responsável. Use dados fictícios. 16:9, cerca de 1600x900, PNG ou WebP, em public/projects/.
    screenshotSlot: {
      alt: {
        pt: 'Espaço reservado: captura do mapa do ZelaSP com marcadores de reportes e do painel de triagem.',
        en: 'Placeholder: capture of the ZelaSP map with report markers and the triage panel.',
      },
    },
    // TODO(gabriel): o diagrama de camadas é provisório; só você pode tirar capturas do mapa com os reportes e do painel de triagem.
    figure: {
      kind: 'flow',
      alt: {
        pt: 'Diagrama das camadas do ZelaSP: frontend React com mapa Leaflet, API ASP.NET Core, camada Application, Infrastructure com EF Core e PostgreSQL com PostGIS.',
        en: 'ZelaSP layers diagram: React frontend with a Leaflet map, ASP.NET Core API, Application layer, Infrastructure with EF Core and PostgreSQL with PostGIS.',
      },
      nodes: [
        { title: { pt: 'Frontend', en: 'Frontend' }, detail: { pt: 'React, TypeScript e mapa Leaflet', en: 'React, TypeScript and a Leaflet map' } },
        { title: { pt: 'ZelaSP.API', en: 'ZelaSP.API' }, detail: { pt: 'ASP.NET Core, JWT e tratamento global de erros', en: 'ASP.NET Core, JWT and global error handling' } },
        { title: { pt: 'ZelaSP.Application', en: 'ZelaSP.Application' }, detail: { pt: 'Serviços, DTOs e regras de negócio', en: 'Services, DTOs and business rules' } },
        { title: { pt: 'ZelaSP.Infrastructure', en: 'ZelaSP.Infrastructure' }, detail: { pt: 'EF Core, repositórios e consultas PostGIS', en: 'EF Core, repositories and PostGIS queries' } },
        { title: { pt: 'PostgreSQL + PostGIS', en: 'PostgreSQL + PostGIS' }, detail: { pt: 'Ponto SRID 4326 e busca por raio', en: 'SRID 4326 point and radius search' } },
      ],
      note: {
        pt: 'O Domain (entidades e contratos de repositório) fica no centro: Application e Infrastructure dependem dele, e ele não depende de nada.',
        en: 'The Domain (entities and repository contracts) sits at the center: Application and Infrastructure depend on it, and it depends on nothing.',
      },
    },
  },
  {
    id: 'asyncflow',
    title: 'AsyncFlow',
    hidden: true,
    summary: {
      pt: 'Um sistema que recebe pedidos de trabalho demorado pela internet, responde na hora que o pedido foi aceito e deixa outro programa fazer o trabalho em segundo plano.',
      en: 'A system that receives requests for slow work over the internet, answers right away that the request was accepted and lets another program do the work in the background.',
    },
    problem: {
      pt: 'Tirar trabalho lento de dentro da requisição HTTP: a API registra a tarefa e responde 202, e um worker separado processa depois.',
      en: 'Move slow work out of the HTTP request: the API records the task and answers 202, and a separate worker processes it later.',
    },
    decisions: {
      pt: [
        'A API valida a entrada com Zod, grava a tarefa como PENDING no PostgreSQL e publica na fila; só então responde 202 Accepted.',
        'Fila durável com mensagens persistentes, prefetch(1) para entregar uma tarefa por vez a cada worker e ack manual: ack ao concluir, nack com requeue em caso de falha.',
        'Monorepo com Node.js Workspaces separando API e worker, e Docker Compose para PostgreSQL e RabbitMQ.',
      ],
      en: [
        'The API validates input with Zod, stores the task as PENDING in PostgreSQL and publishes to the queue; only then it answers 202 Accepted.',
        'Durable queue with persistent messages, prefetch(1) to hand each worker one task at a time and manual acks: ack on success, nack with requeue on failure.',
        'Monorepo with Node.js Workspaces separating API and worker, and Docker Compose for PostgreSQL and RabbitMQ.',
      ],
    },
    // Fonte: README, seções "Current Status & Design Philosophy" e "Potential Evolutions"; o item sobre nack vem do código do worker.
    limits: {
      pt: [
        'O processamento é simulado de propósito (atraso de 5 s), para focar na arquitetura.',
        'Em caso de falha, o worker devolve a mensagem à fila sem limite de tentativas. Dead letter queue e retry com backoff são evoluções mapeadas, ainda não implementadas.',
      ],
      en: [
        'Processing is deliberately simulated (5 s delay) to focus on the architecture.',
        'On failure, the worker returns the message to the queue with no retry limit. Dead letter queue and retry with backoff are mapped next steps, not implemented yet.',
      ],
    },
    result: {
      pt: 'Fluxo completo de ponta a ponta (API, fila, worker e banco). O processamento é simulado de propósito, com um atraso de 5 s, para focar na arquitetura. Evoluções mapeadas: dead letter queue, retry com backoff e observabilidade.',
      en: 'Complete end-to-end flow (API, queue, worker and database). Processing is deliberately simulated with a 5 s delay to focus on the architecture. Mapped next steps: dead letter queue, retry with backoff and observability.',
    },
    // TODO(gabriel): as métricas do README (5 ms, 100 tarefas/s, 1/3/5 workers, "100% após restart") não têm teste ou benchmark no repositório; não foram usadas aqui.
    // TODO(gabriel): o README afirma idempotência, graceful shutdown e Prisma singleton, mas o código não os tem; por isso não aparecem aqui.
    tech: ['TypeScript', 'Fastify', 'RabbitMQ', 'PostgreSQL', 'Prisma', 'Zod', 'Docker Compose'],
    githubUrl: 'https://github.com/gabrielmramos-dev/asyncflow',
    // TODO(gabriel): opcional: GIF do fluxo (POST na API, mensagem na UI do RabbitMQ, status COMPLETED no banco).
    figure: {
      kind: 'flow',
      alt: {
        pt: 'Diagrama do fluxo: cliente, API Fastify, PostgreSQL com a tarefa PENDING, fila RabbitMQ, worker e PostgreSQL com a tarefa COMPLETED.',
        en: 'Flow diagram: client, Fastify API, PostgreSQL with the PENDING task, RabbitMQ queue, worker and PostgreSQL with the COMPLETED task.',
      },
      nodes: [
        { title: { pt: 'API (Fastify)', en: 'API (Fastify)' }, detail: { pt: 'Valida com Zod, grava PENDING e responde 202', en: 'Validates with Zod, stores PENDING and answers 202' } },
        { title: { pt: 'Fila RabbitMQ', en: 'RabbitMQ queue' }, detail: { pt: 'Durável, mensagens persistentes, prefetch(1)', en: 'Durable, persistent messages, prefetch(1)' } },
        { title: { pt: 'Worker', en: 'Worker' }, detail: { pt: 'ack ao concluir, nack com requeue em falha', en: 'ack on success, nack with requeue on failure' } },
        { title: { pt: 'PostgreSQL', en: 'PostgreSQL' }, detail: { pt: 'Status da tarefa: PENDING, depois COMPLETED', en: 'Task status: PENDING, then COMPLETED' } },
      ],
    },
    featured: true,
  },
  {
    id: 'iam-microservice-node',
    title: 'IAM Microservice',
    hidden: true,
    summary: {
      pt: 'Um serviço que cuida de cadastro e login de usuários e decide o que cada pessoa pode acessar.',
      en: 'A service that handles user sign-up and login and decides what each person can access.',
    },
    problem: {
      pt: 'Um hub de autenticação desacoplado para um ecossistema, com regras de negócio independentes da infraestrutura (Fastify, Prisma). O próprio repositório o descreve como um protótipo focado em arquitetura.',
      en: 'A decoupled authentication hub for an ecosystem, with business rules independent of infrastructure (Fastify, Prisma). The repository itself describes it as an architecture-focused prototype.',
    },
    decisions: {
      pt: [
        'Clean Architecture: rotas, controllers e use cases separados; os casos de uso não dependem de Fastify nem de Prisma.',
        'Access token JWT de 10 minutos na resposta e refresh token de 7 dias em cookie httpOnly; senhas com bcrypt.',
        'RBAC com os papéis ADMIN e MEMBER e validação de entrada com Zod na borda.',
        'Trade-offs de segurança escritos no próprio README, com o que ficou para o roadmap (veja Limites).',
      ],
      en: [
        'Clean Architecture: routes, controllers and use cases kept apart; use cases depend on neither Fastify nor Prisma.',
        '10-minute JWT access token in the response and 7-day refresh token in an httpOnly cookie; passwords hashed with bcrypt.',
        'RBAC with ADMIN and MEMBER roles and input validation with Zod at the edge.',
        'Security trade-offs written in the README itself, with what was left for the roadmap (see Limits).',
      ],
    },
    // Fonte: README, seção "Architectural Trade-offs & Security Notes"; o item sobre o refresh vem do código (refresh.ts).
    limits: {
      pt: [
        'JWT stateless: não há revogação imediata de sessão; ela depende da expiração curta do access token (10 min) e da invalidação manual do refresh token.',
        'O refresh token é reemitido a cada uso, mas o anterior não é invalidado: a rotation completa, a blacklist em Redis e o rate limiting estão no roadmap, não implementados.',
        'O próprio repositório se descreve como protótipo focado em arquitetura.',
      ],
      en: [
        'Stateless JWT: there is no immediate session revocation; it relies on the short access token lifetime (10 min) and manual invalidation of the refresh token.',
        'A new refresh token is issued on every use, but the previous one is not invalidated: full rotation, a Redis blacklist and rate limiting are on the roadmap, not implemented.',
        'The repository itself describes this as an architecture-focused prototype.',
      ],
    },
    result: {
      pt: 'Fluxo de cadastro, login, refresh e perfil implementado, com specs dos casos de uso (cadastro e autenticação) e um teste E2E do perfil, em Vitest.',
      en: 'Sign-up, login, refresh and profile flow implemented, with use-case specs (sign-up and authentication) and an E2E test of the profile, in Vitest.',
    },
    // TODO(gabriel): o README fala em "suíte E2E completa", mas o repositório tem 1 spec E2E e 2 specs de use case.
    tech: ['TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'JWT', 'Zod', 'Vitest', 'Docker'],
    githubUrl: 'https://github.com/gabrielmramos-dev/iam-microservice-node',
    figure: {
      kind: 'image',
      src: '/blog/iam-fluxo.png',
      alt: {
        pt: 'Diagrama do fluxo de autenticação: rotas de login e refresh, com emissão de access token (10 min) e refresh token (7 dias) em cookie.',
        en: 'Authentication flow diagram: login and refresh routes, issuing an access token (10 min) and a refresh token (7 days) in a cookie.',
      },
    },
  },
];

export const visibleProjects = projects.filter((p) => !p.hidden);
