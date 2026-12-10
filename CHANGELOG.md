# Histórico de alterações

## Não publicado — 0.3.0

- Referencia o documento central de monitoramento no README e esclarece a configuração de produção e a pendência da Medição otimizada. Base `6cca398`. Alteração em `README.md` e `CHANGELOG.md`.
- Adiciona GA4 com Consent Mode básico, escolha persistente e revogação.
- Configura URL canônica e título próprios para esta ferramenta, com isolamento da preferência e dos cookies.
- Base: `62d79b3`. A integração adiciona `analytics.js` e `analytics.css` e atualiza `index.html` e `README.md`.
- Regressão Playwright/Chromium aprovada: inicialização e destinos dos três links de ferramentas 3D. Consentimento, revogação e bloqueio de ambientes foram testados com requisições do GA4 simuladas e sem servidor local.
- Prepara a ativação em produção a partir de `9441138`. A coleta continua condicionada ao consentimento e às URLs oficiais sem consulta.
- Regressão no Chromium aprovada com coleta simulada e bloqueio nas URLs inelegíveis.
