// Números do README e de docs/DATA.md do sp156-mcp, conferidos lá contra o arquivo real do 1º trimestre de 2025.
// Linhas repetidas: total menos combinações distintas nas 10 colunas guardadas no banco (conferido no .db em 2026-11-29).
// Temas: resposta real de contar_pedidos(agrupar_por: "tema") na demonstração da v0.2.0.
export const sp156Data = {
  quarter: { pt: '1º trimestre de 2025', en: 'Q1 2025' },
  totalRows: 742_904,
  distinctRows: 323_375,
  repeatedRows: 419_529,
  repeatedRatePct: 56.47,
  status: [
    { id: 'finalizada', label: { pt: 'Finalizada', en: 'Closed' }, rows: 715_139 },
    { id: 'aberto', label: { pt: 'Aberto', en: 'Open' }, rows: 23_504 },
    { id: 'cancelada', label: { pt: 'Cancelada', en: 'Canceled' }, rows: 3_948 },
    { id: 'andamento', label: { pt: 'Em andamento', en: 'In progress' }, rows: 313 },
  ],
  // Nomes dos temas como aparecem nos dados; a tradução vai entre parênteses na versão em inglês.
  topThemes: [
    { label: { pt: 'Cidadania e assistência social', en: 'Cidadania e assistência social (citizenship and social assistance)' }, rows: 198_935 },
    { label: { pt: 'Rua e bairro', en: 'Rua e bairro (street and neighborhood)' }, rows: 105_023 },
    { label: { pt: 'Trânsito e Transporte', en: 'Trânsito e Transporte (traffic and transport)' }, rows: 104_857 },
    { label: { pt: 'Lixo e limpeza', en: 'Lixo e limpeza (waste and cleaning)' }, rows: 79_632 },
    { label: { pt: 'Cultura, esporte e lazer', en: 'Cultura, esporte e lazer (culture, sports and leisure)' }, rows: 46_108 },
  ],
  sourceUrl: 'https://github.com/gabrielmramos-dev/sp156-mcp/blob/main/docs/DATA.md',
} as const;
