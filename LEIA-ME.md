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

## Validação

As duas páginas foram verificadas no Chrome em larguras de 320, 360, 390, 430, 768, 1280 e 1440 px. A auditoria local verificou a primeira dobra da Bside, a posição do botão da oferta, o formulário comercial simulado, a pré-seleção da Vitta, o avanço e o retorno nas etapas, a galeria e o destino do link de retorno. O contraste foi calculado para os pares principais. As metas de PageSpeed e métricas de campo desta revisão ficam pendentes de medição na versão publicada.
