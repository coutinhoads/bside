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


## Revisão comercial e polimento — 03/12/2026

- A solicitação de início do projeto substitui o checkout fictício. O formulário em três etapas identifica intenção, site atual e canal preferido (WhatsApp, e-mail, Direct ou ligação), solicita apenas o contato escolhido e classifica intenção imediata como MQL. Não gera cobrança. O endpoint ainda deve ser configurado e testado; sem endpoint, o fluxo permanece explicitamente demonstrativo. A classificação no servidor deve validar os campos e não confiar em valores enviados pelo cliente. Identificação legal, aviso definitivo de privacidade, condições formais de contratação, consentimento e mensuração continuam pendentes.
- A marca comercial é Bside. Os cases de tatuagem foram retirados, por decisão estratégica. A prova atual é a demonstração conceitual Vitta e a referência histórica de desempenho, não depoimento ou resultado de clínica real. Inserir casos autorizados quando disponíveis.
- Renovação opcional, sem cobrança automática: o cliente pode solicitar os arquivos e migrar; se não renovar nem migrar, a hospedagem Bside será desativada ao final do período. Confirmar custo e condições da renovação antes da contratação.
- Corrigida a causa estrutural da sobreposição de listas na oferta: regras de grid concorrentes substituídas por grupos independentes. Reforçados contraste, texto, provas em cards, bônus, calculadora de faturamento bruto, FAQ com primeira pergunta aberta, CTA e canal WhatsApp no formulário. Mantido o fluxo comercial MQL único.
- A comparação facial digital da Vitta foi removida e substituída por tour de ambientes com seleção, setas, gesto de deslizar e ampliação. A âncora `#experimente` agora aponta para o tour. O mapa de exemplo usa OpenStreetMap com atribuição e localização real do Parque Ibirapuera, sem sugerir endereço de clínica fictícia. A rota externa aponta para o Google Maps. Identificar fotos conceituais e utilizar fotos autorizadas do cliente em projetos reais.
- Validação estática: sem IDs duplicados ou referências de âncora/label inexistentes nas páginas. Teste isolado da estrutura CSS/HTML da oferta no Chromium em 320, 360, 390, 430, 768, 850, 1024, 1280 e 1440 px: sem sobreposição das listas e sem overflow horizontal. Teste isolado da lógica e dos campos da Vitta em 390 e 1280 px: avanço, retorno, confirmação e reinício funcionais. Não equivale à renderização integral das páginas publicadas, que permanece pendente, inclusive mapa externo, tour por toque real, MQL, contraste e PageSpeed.
- Não iniciar mídia enquanto não houver confirmação de recebimento real e testes de ponta a ponta. Atualizar fontes do projeto com essas decisões; elas prevalecem sobre registros anteriores.


## Padrão Bside — Security by Design

Decisão: incorporar segurança web como atributo de qualidade da implantação, não como oferta de cibersegurança ou certificação. Referências: [OWASP ASVS](https://owasp.org/projects/asvs/), [REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html), [Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) e [Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html). Aplicar controles pertinentes ao escopo, sem alegar conformidade integral com ASVS ou pentest.

Implementado nesta revisão: solicitação comercial via POST; bloqueio de envio sem HTTPS na origem ou no destino; URL absoluta sem credenciais, query ou fragmento; fetch sem cookies, cache, redirecionamento ou Referer, com timeout; configuração pública sem segredos; minimização de dados do formulário; eventos de conversão locais sem campos pessoais; saída de valores do formulário via textContent. Não há endpoint comercial configurado. A política de privacidade definitiva e as verificações de infraestrutura e backend continuam pendentes.

Checklist obrigatório antes da entrega/publicação comercial, com registro de evidência, data e responsável:

- [ ] HTTPS válido, redirecionamento HTTP para HTTPS e ausência de conteúdo misto; confirmar domínio, certificado e configuração do provedor.
- [ ] Revisar arquivos públicos e histórico relevante para identificar exposição acidental de credenciais e dados. Segredos ficam no servidor/gerenciador apropriado; acesso delegado, menor privilégio e revogação quando necessário.
- [ ] Reduzir dependências e funcionalidades desnecessárias; conferir bibliotecas, recursos externos, versões e permissões. Avaliar cabeçalhos CSP, HSTS, nosniff e proteção contra framing conforme suporte da hospedagem e integrações; não alegar controles não verificados.
- [ ] Validar no servidor campos, tipo, tamanho, enumerações, valor e classificação comercial; rejeitar payload inválido; tratar saída como texto; aplicar limites de tamanho/taxa, proteção antispam, CORS restrito aos domínios previstos (não é autenticação), autenticação das integrações servidor a servidor quando aplicável e deduplicação. O endereço público do webhook não é um segredo nem substitui controle de acesso.
- [ ] Verificar resposta HTTP e persistência efetiva; testar envio válido, campos inválidos, erro/timeout e tentativa duplicada; confirmar registro e notificação; não disparar conversão em falha ou simulação.
- [ ] Definir finalidade, acesso, retenção, exclusão e backup dos dados; política de privacidade, identificação do controlador e canal de direitos dos titulares; consentimento quando aplicável para tags. Não solicitar dados de saúde nem mandar dados de pacientes ou campos do formulário às plataformas de anúncios.
- [ ] Revisão técnica básica orientada à OWASP e correção/reteste de problemas relevantes dentro do escopo contratado. Registrar controles testados, pendências e riscos residuais; não equivale a auditoria independente, certificação ou teste de intrusão especializado.
- [ ] Publicar somente após aprovação e checagem de ponta a ponta; para a Bside, manter captação em prévia até endpoint, documentação e rastreamento prontos.

A copy comercial apresenta esse padrão de entrega como compromisso de processo; não afirma que controles de servidor ausente já foram testados. Não oferecer garantia de invulnerabilidade ou proteção absoluta. A Vitta continua demonstrativa.


## SEO técnico — 03/12/2026

Bside: título e descrição focados em sites para estética avançada e harmonização facial; canonical absoluto da URL pública atual; Open Graph e Twitter Card; JSON-LD Organization, WebSite, WebPage e Service com informações reais e sem avaliações inventadas; alt descritivo em imagens informativas, nomes de links explícitos. Não incluir dados de clínica fictícia como dados de negócio real.

A página comercial permanece temporariamente com `noindex,nofollow`, pois o endpoint de captação ainda está vazio e os documentos definitivos pendentes. O Lighthouse penaliza esse bloqueio intencional; não prometer nota 100 sem novo teste. Na ativação comercial, remover a diretiva de bloqueio da Bside, conferir cabeçalhos HTTP, atualizar canonical/OG/JSON-LD para o domínio definitivo, publicar sitemap das URLs indexáveis e verificar robots.txt na raiz efetiva do domínio (em GitHub Pages de projeto, /bside/robots.txt não é o robots.txt da origem). Solicitar indexação no Search Console após validação. Manter Vitta fictícia com noindex. Validar dados estruturados e repetir PageSpeed mobile/desktop; pontuação SEO não equivale a posicionamento ou tráfego orgânico.


## Formulário inline e indexação — 03/12/2026

Esta revisão substitui a janela modal de contratação por uma seção no corpo da Bside (`#atendimento`), com cinco etapas: intenção, situação do site, nome e clínica opcional, canal e contato correspondente, revisão e confirmação. Todos os CTAs comerciais navegam para essa seção; não reiniciam os campos ao navegar. Preservada a qualificação MQL, a validação, o envio HTTPS e o modo prévia sem endpoint. O formulário ainda não recebe leads reais.

A pedido do responsável, foi liberada a indexação da Bside (`index,follow`), apesar de a integração comercial estar pendente. O sitemap contém somente a URL comercial canônica; não inclui a Vitta fictícia, que mantém noindex. Ao migrar para domínio próprio, atualizar metadados e sitemap. Não houve novo teste Lighthouse completo nesta revisão; nota SEO 100 não confirmada. Antes de tráfego, conectar webhook, testar persistência, privacidade, consentimento, eventos e navegação em dispositivos reais.

## Benefícios técnicos e simplificação da oferta — 03/12/2026

O tratamento de até três fotografias por IA deixa de integrar o escopo inicial, por decisão de reduzir retrabalho e preservar margem. Continuam incluídos três bônus: kit Google Meu Negócio, copy estratégica e backup de contatos em planilha. O preço R$ 699, o site personalizado, SEO/GEO, captação, revisão de segurança, hospedagem por 12 meses e demais condições permanecem. Utilizar fotografias autorizadas do cliente; tratamento de imagem não é obrigação contratual. Esta decisão prevalece sobre registros anteriores com quatro bônus.

Os indicadores de desempenho e SEO de 100/100 mobile foram informados pelo responsável a partir do relatório https://pagespeed.web.dev/analysis/https-coutinhoads-github-io-bside/jsxfaxuprzpgxuywnq02vn?form_factor=mobile . O relatório não pôde ser consultado independentemente nesta sessão. A página o identifica como referência da versão anterior, não garantia de resultados ou medição da atualização. Acessibilidade e boas práticas são critérios de revisão, sem nota numérica atribuída. Revalidar as notas e testar novamente após implantação. O formulário inline de cinco etapas, indexação e sitemap permanecem. Endpoint, política definitiva, mensuração e teste real continuam pendentes.


## Mobile-first e ritmo de navegação — 03/12/2026

Referências consultadas diretamente no repositório `coutinhoads/portfolio`: `art-by-raposo/index.html`, `art-by-raposo/css/style.css`, `art-by-raposo/js/main.js` e `giulia-palinka/index.html`. Adaptados os princípios de prévia de cards, navegação horizontal, indicadores, microinterações e transições; não copiados materiais, formulários, dados ou integrações dos projetos de clientes.

Bside: hero e espaçamentos compactados até 849 px; títulos e alguns textos encurtados; sete conjuntos de cards (dores, especialidades, benefícios, segurança, prova, bônus e processo) com scroll-snap nativo, prévia do próximo card, setas, contador e controle por teclado. Sem autoplay, clones ou biblioteca adicional; conteúdo permanece no HTML e layout de desktop preserva grids. Animações curtas respeitam a preferência por movimento reduzido. Formulário inline de cinco etapas imediatamente após a oferta; FAQ e autoridade depois, CTAs continuam apontando para #atendimento. Nenhuma alteração de preço, escopo, endpoint, segurança, dados estruturados ou indexação.

Validação estática: IDs, âncoras, sete rails, formulário e transporte HTTPS preservados. Teste de renderização em dispositivos reais, gestos, transições, overflow, CLS e nova medição PageSpeed ainda pendentes. Não atribuir pontuações anteriores a esta revisão. Vitta permanece inalterada.

## Público e linguagem — 03/12/2026

Copy Bside revisada para profissionais autônomos, profissionais que atendem em espaços compartilhados e donos de clínicas de estética avançada/harmonização facial, inclusive quem está criando o primeiro site ou quer melhorar o atual. Linguagem orientada a benefícios; termos técnicos ficam subordinados à explicação prática. Metadados e dados estruturados refletem esse público. Formulário e payload mantidos, com rótulos inclusivos; preço, escopo, três bônus e layout mobile preservados. Rodapé deixa de simular a logomarca por texto genérico: símbolo oficial existente temporariamente. A arte completa original é referenciada no JSON Elementor antigo como Logo-Preto-e-Dourado.webp, mas não foi recuperada; substituir pelo arquivo oficial para fundo escuro quando disponível. Não inventar wordmark. Validação visual e integração real pendentes.


## Oferta e condições de entrega — 03/12/2026

Esta decisão prevalece sobre as condições comerciais anteriores. Preço R$ 699 à vista no Pix, ou pagamento integral via cartão parcelado por link InfinitePay, com total e taxas informados antes do aceite. Condição excepcional de entrada de 50% e saldo de 50% após aprovação e antes da publicação é negociada individualmente, não divulgada como oferta padrão. Enviar contrato/condições antes ou junto da cobrança. Iniciar produção somente após formalização, pagamento inicial acordado e recebimento de todas as informações, materiais e acessos.

Inclui uma landing page personalizada, um registro padrão .com.br disponível e elegível em nome do cliente por 12 meses desde o registro (ou configuração do domínio existente com autorização), hospedagem e HTTPS por 12 meses desde a publicação, revisão técnica, uma rodada consolidada de ajustes antes de publicar e uma rodada de pequenas atualizações de conteúdo nos primeiros 30 dias após publicação. Alterações estruturais, funcionalidades e pedidos adicionais são orçados à parte; correções de falhas respeitam garantias aplicáveis. Três bônus preservados. Prazo de 7 dias úteis para apresentação, não para publicação. Publicação e entrega definitiva após aprovação e quitação. Renovação opcional, sem cobrança automática; informar valor antes da contratação. Não fixar preço de renovação ou tabela de alterações antes de confirmar custos e capacidade de hospedagem. Contrato futuro deverá definir propriedade intelectual/licenças, prévia privada, limites objetivos, cancelamento e direitos legais, com revisão jurídica. Não usar prévias gratuitas individualizadas como estratégia de venda.

Página Bside: notas PageSpeed em um único bloco, com referência histórica informada pelo responsável, não resultado desta revisão. Vitta é demonstração e não caso real. Formulário de cinco etapas e payload preservados; não há cobrança na página, endpoint continua vazio. FAQ e metadados atualizados. Vitta: chamada final inclusiva para profissionais autônomos e clínicas. Não publicar campanha até verificar infraestrutura, domínio, termos definitivos, recebimento de leads e PageSpeed.


## LP enxuta e legibilidade mobile — 03/12/2026

Feedback de navegação no iPhone 14 Plus: excesso de extensão, texto pequeno, cards altos com áreas vazias, demonstrações redundantes e barra fixa disputando espaço. Bside reestruturada de 15 para 7 seções: hero com uma única demonstração Vitta, benefícios em lista visível, qualidade técnica/segurança, processo, oferta, formulário e FAQ. Removidas seções independentes de dores, especialidades, bônus, autoridade, comparativo de preços e simulador; benefícios essenciais e três bônus preservados na copy e oferta. Segurança concentrada no bloco técnico e FAQ. Carrosséis retirados da LP comercial para não ocultar argumentos essenciais; demonstração Vitta permanece intacta. Texto principal 16px, informações auxiliares normalmente 14–15px, margens compactas e CTA fixo menor, oculto durante hero, oferta e formulário e após a oferta. Formulário MQL de cinco etapas e integração inalterados. Preservados preço, condições, marca, notas PageSpeed históricas, SEO e arquitetura sem bibliotecas. Validação estática de âncoras e IDs; teste visual em Safari/iPhone e nova medição PageSpeed não executados nesta sessão. Não há promessa de pontuação na revisão atual.


## Refinamento estratégico premium — 03/12/2026

Referências discutidas: Squarespace (personalização e clareza), Hyper3D (profundidade e iluminação), Postideal (identificação com o nicho) e Raposo/Giulia (microinterações). Bside reforça serviço pronto e conhecimento aplicado, sem desqualificar ferramentas de IA; acabamento com gradientes estáticos, sombras seletivas e carrossel mais lento (8s), pausado por interação. Vitta mantém identidade editorial, hero aprovado, fotografias, tour e formulário demonstrativo, com ajustes de contraste, leitura e navegação mobile. Sem WebGL, bibliotecas novas, mudanças de preço, escopo, fluxo comercial ou integração. Decisões são hipóteses de melhoria, não resultados comprovados de conversão. Revisão visual em dispositivos e nova medição PageSpeed pendentes.


## Componentes editoriais replicáveis — 03/12/2026

Vitta: carrossel horizontal dos três procedimentos com fotografias, gestos nativos, setas, contador e suporte de teclado; procedimentos adicionais permanecem visíveis. Sem autoplay nos cards clínicos para preservar leitura. Fotografias de apresentação e experiência recebem moldura editorial e revelação suave ao entrar na tela. CSS e JS em assets/editorial-motion.css e assets/editorial-motion.js; sem bibliotecas, sem WebGL, respeitando preferência por movimento reduzido. Bside: chamada da demonstração explicita a experiência interativa, sem mudar oferta, formulário ou estrutura.

### Replicação por cliente

1. Briefing único: nome/marca, paleta, fotos autorizadas (retrato, hero, procedimentos, ambiente), serviços, diferenciais, dados profissionais verificados, canais de atendimento e dados realmente necessários no formulário.
2. Clonar estrutura estática para repositório do cliente, adaptar identidade, conteúdo e imagens; manter os componentes editoriais, os atributos de navegação e os nomes de classes. Configurar variáveis de cor --editorial-card, --editorial-line e --editorial-accent.
3. Validar links e navegação, formulário e destino real, rastreamento permitido/consentimento, privacidade, SEO, desempenho e responsividade. Remover todos os dados demonstrativos, noindex da Vitta apenas quando houver conteúdo real aprovado e configuração correta; não usar imagens, credenciais ou resultados fictícios como reais.
4. Apresentar em até sete dias úteis após formalização, pagamento inicial e recebimento integral de informações e acessos. Publicar em domínio do cliente após aprovação e quitação. Não aumentar escopo com efeitos personalizados ou integrações complexas sem novo orçamento.

Componente reutilizável: contêiner data-editorial-carousel com .editorial-rail e filhos .editorial-card, botões data-editorial-prev/next e contador data-editorial-count. Usar IDs únicos para aria-controls. data-editorial-reveal em fotografias editoriais. Teste visual em Safari/iPhone, teclado e novo PageSpeed continua pendente.
