# Prévia Bside e Vitta

Extraia a pasta inteira e abra `index.html` no Chrome ou Safari. A demonstração abre em `vitta.html` e volta para a oferta na Bside. Os arquivos visuais e as fontes estão em `assets/`. A versão pública do GitHub Pages continua sendo a referência recuperável anterior a esta revisão.

## Arquivos

- `index.html` contém a landing page Bside.
- `vitta.html` contém a clínica conceitual, a galeria e a avaliação simulada em três etapas.
- `assets/commerce.js` contém os pontos de conexão comercial. Os destinos estão vazios na prévia.
- `assets/` contém as fontes, imagens e a captura da Vitta no celular.

## Antes de publicar a versão comercial

- Entregar o link de checkout e confirmar Pix, condições reais do cartão e renovação após 12 meses.
- Definir o canal comercial, a identificação da empresa e os textos aprovados de privacidade e contratação.
- Definir o endereço do serviço de formulário. No servidor, validar os envios, receber o webhook e salvar o backup em planilha.
- Configurar consentimento e ligar GA4 e Pixel aos eventos permitidos. O clique no checkout indica intenção. A confirmação de pagamento deve vir do provedor de checkout. A simulação da Vitta fica fora da mensuração comercial.
- Rever a indexação da Bside no domínio definitivo e medir PageSpeed e métricas de experiência na versão publicada. A Vitta, como clínica fictícia, mantém noindex.
- Inserir foto ou vídeo da representante da Bside e vídeo da clínica quando houver materiais autorizados.

## Consolidação final

Esta branch parte de `refinamento-codex`, preservando os ativos externos, o banner aprovado da Vitta, os mockups mobile, a galeria, o formulário em etapas e o arquivo de configuração comercial. O refinamento da Bside inclui copy de resposta direta, Bento Grid visual, bônus demonstrativos e comparação de preços publicados. A Vitta recebeu melhorias de autoridade, experiência e retorno à oferta.

A comparação comercial de R$ 1.550 utiliza três referências públicas da Dev LA consultadas em 03/12/2026 (landing page Essencial à vista R$ 960, configuração de Pixel e GA4 R$ 200, hospedagem anual Start R$ 390). Não representa preço anterior da Bside nem equivalência integral dos escopos. Não publicar os preços avulsos sugeridos de R$ 3.140 como preços praticados sem estabelecer tabela comercial real.

## Validação

O README da revisão Codex registra testes de navegador nas larguras 320, 360, 390, 430, 768, 1280 e 1440 px realizados naquela revisão. Esses resultados não se transferem automaticamente à versão consolidada. Nesta branch, foram verificadas as referências de ativos, os IDs duplicados, as âncoras locais e a preservação dos fluxos demonstrativos por inspeção estática do código. Nova validação visual, funcional, de contraste e PageSpeed da versão consolidada permanece pendente.

A pontuação de PageSpeed exibida na página é histórica, referente à prévia Bside de 02/12/2026, não uma medição da versão consolidada.

A branch `main` continua preservada. Não publicar a versão comercial até configurar os destinos e documentos reais e validar novamente as páginas.
