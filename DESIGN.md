# DESIGN — Bside e Vitta

> Documento vivo de direção de arte, UI/UX, front-end e CRO. Atualizar após cada decisão validada. Não equivale a uma autorização de redesign, mudança de copy ou ampliação do produto.
>
> Base desta revisão em 03/12/2026: `305d21a73483cc5511cab94e1472b3e34cfd9794` (main). Estado: prévia comercial com captação ainda por configurar.

## 1. Objetivo e princípios

- Elevar a qualidade percebida e evitar a aparência de template genérico de IA, sem sacrificar clareza, velocidade ou conversão.
- Padronizar a engenharia e personalizar a experiência: arquitetura estática, componentes reutilizáveis, conteúdo e identidade adaptados por cliente.
- Bside vende o trabalho pronto: estratégia, copy, design, SEO técnico/local, preparação para buscas com IA, captação, medição e revisão técnica. Vitta demonstra o produto. Não confundir estética visual com resultado comercial comprovado.
- Oferta atual: R$ 699 à vista no Pix, cartão conforme condições reais; domínio .com.br disponível e hospedagem/SSL por 12 meses, apresentação em até 7 dias úteis após contratação, pagamento e materiais completos. Preservar escopo e condições do código vigente; não inventar promessas, provas, credenciais ou urgência.
- Feedback é hipótese de melhoria. Comparar com estratégia, pesquisas, público, usabilidade e viabilidade antes de implementar. Evitar alterações simultâneas que impeçam avaliar resultados.

## 2. Referências e síntese de direção

| Referência | Princípio aproveitável | Limite |
|---|---|---|
| Postideal | Copy de identificação com o profissional de estética e dores comerciais | Não copiar frases, números ou promessas |
| Squarespace / Blueprint AI | Minimalismo, direção de marca, personalização, hierarquia e clareza de produto | Não confundir marketing da plataforma com estudo de conversão |
| Igor Raposo e Giulia Palinka (referências próprias) | Fotografia integrada, revelação tipográfica, ritmo, movimento lateral e transições | Não clonar identidade de tatuagem; preservar leitura e desempenho |
| Hyper3D | Profundidade, iluminação ambiente, demonstração visual | Não introduzir WebGL ou 3D pesado como requisito |
| Tape Room Studio / Lovable | Composição editorial, fotografia e hierarquia | Inspiração, não reprodução |
| Radiant Miami Aesthetics / Lovable | Apresentação premium dos procedimentos e jornada de avaliação | Não importar provas clínicas fictícias ou resultados não verificados |
| Omen Ink Canvas / Lovable | Referência ainda a validar visualmente | Efeitos em execução não confirmados |

Referências são insumos, não especificações obrigatórias. Inspecionar novas referências antes de atribuir técnicas ou superioridade. Não copiar ativos, textos ou código de terceiros sem autorização.

## 3. Identidade visual e tokens

### Bside — premium tecnológico e comercial

- Fundo escuro predominante: #100E0C (base), #15110E (abertura), #1C1712 (superfície).
- Texto claro: #F5EEE4; secundário #C5B9AB / #D9CBBD.
- Dourado: #AE7C3C (marca), #DEB677 / #E3B97C (ênfase). Em superfície clara usar #7B4C1D ou tom equivalente com contraste validado.
- Seções claras: #F4EBDF / #FBF5EC; texto escuro #241910.
- Tipografia existente: Plus Jakarta Sans para títulos e valores; Manrope para texto e interface. Fontes WOFF2 locais, pesos 400–800, font-display: swap. Evitar novas famílias sem necessidade demonstrada.
- Logotipo oficial presente no cabeçalho e rodapé; cabeçalho mobile discreto, sem linha decorativa. Não redesenhar a marca automaticamente.
- Proposta visual: hierarquia forte, profundidade seletiva, contraste entre superfície clara e escura, poucos elementos simultâneos, sem cards em torno de todo conteúdo.

### Vitta — luxo editorial, acolhimento e confiança

- Papel #F5EEE6; texto #24180F; secundário #67564A; acento #694A38; marrom profundo no hero #2A1A12.
- Títulos editoriais em Georgia/serif; Manrope para leitura; Plus Jakarta Sans nos botões existentes.
- Fotografias amplas com corte intencional, composições assimétricas, tons quentes, molduras discretas; interfaces clínicas sem excesso de efeitos tecnológicos.
- Preservar logotipo, hero e identidade próprios. Vitta é fictícia: imagens conceituais e simulações explicitamente identificadas; nenhuma credencial ou resultado clínico apresentado como real.

### Escalas e composição

- Diretriz de espaçamento para novas alterações: escala 4/8/12/16/24/32/48/64 px, interpolada com clamp quando útil. Não impor essa escala retroativamente sem teste.
- Margens mobile da abertura: clamp(14px, 4vw, 24px), respeitando safe areas; largura útil máxima 38rem na abertura mobile. Desktop mantém composição em duas colunas com imagem.
- Corpo de texto preferencialmente 16 px ou mais; textos auxiliares podem ser menores, mas legíveis e contrastados. Não reduzir condições essenciais a letras ilegíveis. Títulos fluidos, sem quebra arbitrária de palavra.
- Raio moderado (6–12 px em superfícies, circular somente para controles apropriados); sombras leves, gradientes estáticos e iluminação localizada; evitar excesso de contornos e glassmorphism.
- Hierarquia: uma promessa principal, um elemento visual que materialize o benefício, preço e condições subordinados à intenção comercial, um convite claro à próxima etapa.

## 4. Arquitetura existente — preservar

**Bside (index.html):** hero com nicho, pergunta sobre descoberta no Google, CTA comercial e captura mobile da Vitta; letreiro; seção da demonstração; benefícios e exemplos Google/Maps e IA; oferta; formulário de três etapas (#atendimento); processo; FAQ. Os três espaços para portfólio ficam em um template inerte após a demonstração. CTAs comerciais direcionam ao formulário, sem cobrança automática. Preservar payload, qualificação, validação, UTMs, eventos e fallback demonstrativo.

**Vitta (vitta.html):** hero fotográfico; procedimentos com carrossel; profissional; experiência; tour interativo e mapa de referência; avaliação simulada de três etapas; FAQ e retorno à Bside. Preservar seleção de procedimentos, galeria, setas/gestos, acessibilidade, retorno e noindex.

**Componentes atuais:**
- assets/editorial-motion.css e assets/editorial-motion.js: carrossel com scroll-snap nativo, setas/contador/teclado e revelação de imagens. data-editorial-carousel e data-editorial-reveal. Variáveis --editorial-card, --editorial-line e --editorial-accent. Há seletores específicos de #procedimentos; generalizar somente quando houver demanda real de reutilização e teste.
- assets/commerce.js: configuração comercial pública, atribuição UTM, evento local e validação HTTPS do endpoint. Não inserir segredos nem alterar integrações por decisão estética.
- Na seção de benefícios, `data-search-story` anima os exemplos ilustrativos de busca e oferece replay. O rótulo de simulação acompanha cada exemplo, com uma nota consolidada no rodapé.
- Letreiro Bside: movimento breve e finito, sem botão permanente. Carrossel de quatro benefícios com setas, gestos e teclado, com um cartão inteiro por vez no mobile. Os carrosséis de benefícios e procedimentos Vitta têm avanço manual.

## 5. Movimento e microinterações

- Movimento com função: revelar informação, orientar rolagem, demonstrar produto ou dar feedback. Não usar como ornamento gratuito.
- Preferir transform/opacity, scroll-snap, IntersectionObserver e CSS nativo. Revelações curtas (~0,3–0,85 s); zoom inicial suave e pontual. Evitar reflows a cada quadro, paralaxe intensa, filtros caros e animações acima da dobra que ocultem conteúdo durante tempo excessivo.
- Não forçar rolagem vertical. Carrosséis informativos mantêm controle manual, teclado e pausa quando houver movimento contínuo. Animar apenas quando pertinente e visível; respeitar prefers-reduced-motion. Conteúdo legível mesmo se JS falhar.
- Não adicionar bibliotecas, modelos 3D ou vídeos pesados para cada cliente. Antes de criar efeito novo, avaliar possibilidade de reutilizar componente existente.

## 6. Responsividade, acessibilidade e QA

- Mobile-first e fluid sizing; não criar exceções para cada aparelho. Usar largura disponível, minmax(0,1fr), flex-wrap, clamp, svh e safe areas. Sem alturas fixas que cortem conteúdo; em telas pequenas/zoom o conteúdo pode passar da dobra naturalmente.
- A primeira dobra deve dominar a tela, com indicação discreta da seção seguinte quando houver espaço. Não impor esse efeito a todos os tamanhos sacrificando legibilidade.
- Testar viewport CSS 320, 360, 375, 390, 414, 428 (referência iPhone 14 Plus), 430, 440, 768, 850, 1024, 1280 e 1440 px; alturas curtas/altas e paisagem. Testar Safari iOS, Chrome Android e desktop quando disponíveis; emulação não equivale a aparelho real.
- Verificar ausência de overflow horizontal, colisão, corte, salto de layout, CTA oculto sob barras do navegador ou sticky, gestos e foco. Testar navegação por teclado, ordem de leitura, zoom 200%, contraste WCAG AA (4,5:1 texto normal; 3:1 texto grande e controles pertinentes), alvos preferencialmente 44 px, labels, nomes acessíveis e movimento reduzido.
- Testar formulário completo, validação/erro, retorno, simulações, carrosséis, tour, links, imagens e mapa. Testar com rede lenta e JS desabilitado quando relevante.
- Usar navegador integrado para inspecionar e revisar cada implementação, com captura antes/depois e registro de viewport, versão e resultado. Se indisponível, registrar bloqueio; não afirmar aprovação visual. Não publicar uma nova alteração visual como validada apenas por inspeção de código.

## 7. Performance, SEO e segurança

- Meta: PageSpeed/Lighthouse Performance >95 mobile e desktop, medida na versão publicada, não garantida. Registrar URL, data, dispositivo e resultados reais. Core Web Vitals de referência: LCP <=2,5 s, INP <=200 ms, CLS <=0,1, quando dados de campo existirem; não confundir laboratório com campo.
- Imagens dimensionadas, formatos e peso adequados, prioridade apenas para imagem LCP e lazy-loading abaixo da dobra, fontes locais e swap; evitar novas dependências, requisições e CSS redundante.
- Diagnóstico estático inicial: index.html ~144 mil caracteres, CSS inline ~96 mil caracteres e 72 ocorrências de @media; Vitta ~47 mil caracteres, CSS inline ~25 mil caracteres e 22 ocorrências de @media. Há sucessivas camadas de regras; risco de regressão e manutenção. Consolidar gradualmente por componente, com equivalência visual e funcional comprovada, não reescrever tudo. Não assumir que tamanho do código determina sozinho a nota.
- Bside indexável no código atual, canonical e metadados/JSON-LD Organization, WebSite, WebPage e Service. Atualizar domínio definitivo e verificar indexação, sitemap, robots e dados estruturados quando lançar. Vitta fictícia permanece noindex,nofollow. SEO técnico/local e GEO são preparação, não garantia de ranking, recomendações ou contatos. Não atribuir ao algoritmo de anúncios Meta uma consulta direta ao Google sem evidência.
- Segurança proporcional à arquitetura: HTTPS, credenciais no servidor, validação no backend, minimização de dados, consentimento, prevenção de abuso, dependências revisadas e referências OWASP. Não prometer certificação/invulnerabilidade. Nenhum dado de saúde deve ir para eventos publicitários.

## 8. CRO e entrega replicável

- Priorizar hipótese comercial: interesse → descoberta → demonstração → confiança → oferta → solicitação qualificada → pagamento/briefing. Nenhuma promessa de pacientes garantidos.
- Medir sessões, início e conclusão de formulário, leads válidos/MQL, vendas e CAC; não confundir cliques com vendas. Testar mudanças de copy ou layout com dados quando possível.
- Não iniciar mídia paga enquanto captação, documentação e mensuração não forem reais e verificadas. assets/commerce.js está com checkoutUrl, contactUrl, leadEndpoint, ga4MeasurementId e metaPixelId vazios na base revisada.
- Fluxo cliente: briefing com identidade, informações, fotos autorizadas, procedimentos, diferenciais e destino dos contatos; copiar estrutura aprovada, personalizar tokens e conteúdo, configurar repositório/domínio/integrações, validar técnica e visualmente, apresentar e publicar conforme contrato. Não aumentar prazo/custo com animações exclusivas desnecessárias.

## 9. Protocolo de trabalho e registro

1. Ler DESIGN.md, LEIA-ME.md, fonte atual e contexto comercial. Confirmar commit base.
2. Identificar necessidade, hipótese, benefício, risco e escopo. Preservar copy, estratégia e integrações salvo solicitação específica.
3. Realizar mudança mínima em branch própria; preferir componente reutilizável. Não acumular overrides sem necessidade.
4. Revisar diff, referências, semântica, JS, acessibilidade, responsividade e performance. Utilizar navegador integrado; documentar falhas e limites.
5. Apresentar resultado, mudança de decisão e pendências. Atualizar DESIGN.md com feedback e evidência; integrar sem sobrescrever alterações concorrentes.

### Registro inicial — 03/12/2026

- Diretriz validada pelo usuário: evoluir progressivamente, sem reconstrução, identidade autoral e responsividade fluida; preservar estratégia, copy e integrações salvo solicitação.
- Feedback anterior incorporado: logo menor, mais largura útil, primeira dobra dominante, informações complementares discretas, animação de busca ilustrativa; não retornar ao hero exclusivamente textual por padrão.
- Base revisada: index.html, vitta.html, assets/editorial-motion.css, assets/editorial-motion.js, assets/commerce.js e LEIA-ME.md. Inspeção estática: sem IDs duplicados nem âncoras/labels/aria-controls locais quebrados nas duas páginas; fontes locais, viewport e preferências de movimento presentes. Isso não certifica acessibilidade, segurança ou performance.
- Navegador integrado indisponível nesta sessão (conexão/contexto de origem exigido). Revisão integral renderizada, Safari iOS, testes de interação e PageSpeed atuais permanecem pendentes.
- Decisão desta revisão: somente documentação. Nenhum HTML, CSS, JS, copy, preço ou integração alterado.
- Próximo trabalho: receber referências e feedbacks, avaliar visualmente quando navegador disponível, selecionar um refinamento por vez. Prioridade técnica: consolidar CSS redundante com testes de regressão; prioridade comercial: integração real e validação do funil.

### Modelo para novos registros

Data / commit base / referência ou feedback / problema observado / hipótese / decisão (adotar, testar, rejeitar ou adiar) / arquivos e componentes / verificação visual e funcional / performance e acessibilidade / pendências / commit final.

### Refinamento do carrossel de benefícios — 03/12/2026

- Feedback: manter rolagem automática e retirar o botão quadrado de pausa que compete com as setas.
- Decisão: controle textual Auto ligado/Auto pausado integrado ao contador, mantendo operação por teclado e escolha explícita de pausa. Intervalo de 8 s após a última rolagem; gestos e setas não desativam permanentemente o avanço. Suspender enquanto houver interação, foco de teclado, hover em desktop, seção fora da vista, aba oculta ou preferência de movimento reduzido.
- Escopo: somente controles e lógica do carrossel de benefícios Bside; Vitta, copy, oferta, formulário e integrações preservados. Revisão estática e confirmação de commit; teste de navegador pendente se a conexão continuar indisponível.

### Busca animada — 03/12/2026

- Feedback: simular digitação humana e resposta progressiva, em vez de texto estático ou revelação por máscara.
- Decisão: reutilizar data-search-story na abertura e nos exemplos Google/Maps e ChatGPT/Meta AI; digitação por caracteres e resposta ilustrativa progressiva, com espaço reservado, replay opcional, movimento finito e fallback estático para movimento reduzido ou JS indisponível. Não imitar resultado real, ranking ou recomendação verificada. Sem bibliotecas ou chamadas externas.
- Validação: sintaxe do script, IDs, âncoras e escopo revisados estaticamente; navegador integrado continua bloqueado por falta do contexto de origem. Revisão visual e PageSpeed pendentes.

### Linha do tempo de contratação — 03/12/2026

- Feedback: explicar visualmente o início, meio e chegada, reduzindo a dependência de texto corrido.
- Decisão: lista ordenada de três etapas com marcadores conectados, ícones de pagamento, preparação e bandeira de chegada; vertical no mobile, horizontal no desktop, animação breve de entrada, respeitando movimento reduzido. Destaque para 7 dias úteis, sem alterar as condições de contagem, aprovação e publicação.
- Escopo: seção #processo; demais seções e integrações preservadas. Validação estática de sintaxe e referências. Navegador integrado indisponível nesta sessão; revisão visual e de desempenho pendentes.

### Formulário orientado ao início do projeto — 03/12/2026

- Feedback: a página deve vender; o formulário deve confirmar que o visitante entendeu a proposta e quer receber contato para iniciar o projeto, não solicitar orçamento genérico.
- Decisão: apresentar investimento e principais inclusões na primeira etapa, destacar intenção imediata sem pré-selecioná-la, manter opções de planejamento e avaliação para qualificação honesta. Confirmar dados, canal e expectativa de contato do desenvolvedor na última etapa. Checkbox obrigatório de ciência da proposta e intenção de contato, adaptado à intenção selecionada; não equivale a contrato, consentimento publicitário ou cobrança. Preservar cinco etapas, schema do payload, classificação MQL, envio seguro e fallback de prévia. A ciência é validação local, não registro contratual no backend.
- Escopo: #atendimento, textos relacionados à confirmação e estilos locais; oferta, cronograma, integrações e demais seções preservados. Validação estática, sem confirmação visual no navegador integrado (contexto de origem indisponível). Endpoint comercial continua vazio; não iniciar mídia antes de conectar e testar captação.

### Revisão da landing page — 03/12/2026

- Abertura: a pergunta sobre a descoberta no Google evita pressupor uma busca em curso. O foco comercial é “Quero meu site”, com acesso à demonstração ao lado do CTA na hierarquia. A captura existente da Vitta tem 373 × 840 px e 74.904 bytes. A legenda identifica a clínica fictícia. O logotipo oficial ganhou tamanho no cabeçalho mobile.
- Preço: retirar o card da primeira dobra e da primeira etapa é uma hipótese de teste. A ausência do preço na abertura pode reduzir a pré-qualificação inicial. Avaliar início e conclusão do formulário, MQLs e vendas com dados reais. O destaque de R$ 699 fica na oferta e no resumo final. No mobile, a barra fixa só aparece após a saída completa do hero, antes da oferta e do formulário.
- Benefícios: quatro cartões manuais. O cartão de velocidade descreve a implementação. A referência anterior de 100/100 não teve verificação independente no relatório histórico e saiu da página. Os exemplos Google/Maps e IA continuam identificados no próprio cartão e há uma nota no rodapé sobre a visibilidade.
- Formulário: (1) momento e situação opcional do site, (2) nome e perfil ou empresa opcional, (3) canal, contato, resumo e aceite. A omissão da situação do site usa a mesma chave `tem_site`, com valor vazio, e aparece no resumo como “Não informado”. O POST, as opções de contato, a atribuição e a classificação comercial continuam no fluxo original. Oferta, FAQ, prazo, escopo, condições e Vitta seguem a base.
- Portfólio: TODO inserir três casos autorizados em `#portfolio-template`, cada um com nome, imagem otimizada de até 120 KB, dimensões, texto alternativo e URL real. Confirme os três destinos e só então substitua o template pela seção visível. Os espaços não fazem requisições de imagens e não geram links ativos.
- Versionamento: revisão isolada em `landing-bside-conversao` a partir de `305d21a`. A main remota seguia nesse commit na segunda consulta. Três branches remotas tinham commits fora da main (lp-conversao-fluida, lp-conversao-fluida-integrada e refinamento-bside-vitta) e foram preservadas.
- Pendências: configurar e verificar o endpoint comercial, incluindo aceitação de `tem_site` vazio, recebimento, privacidade e mensuração. Medir a versão publicada com PageSpeed/Lighthouse e validar em dispositivos reais antes de usar o resultado como prova.
- Validação: Playwright com Chrome headless 158.0.8127.107, em 390 × 844 e 1440 × 900. Capturas de página inteira antes e depois foram guardadas em `../validacao-bside/`, fora do checkout. Revisão visual das duas resoluções, sem excesso de largura da página ou erros no console. O subtítulo ocupou uma linha em ambos. Confirmados carrossel manual, controles por teclado, barra fixa mobile, avanço e retorno do formulário, validação de canais e aceite. POST HTTPS interceptado em ambiente de teste confirmou payload, UTM, indicação de falha, reenvio e evento de sucesso. Nenhum lead foi enviado.
- Desempenho local: em uma navegação sem limitação de rede, o Chrome registrou LCP de 192 ms no cenário mobile e 148 ms no desktop. Não houve deslocamento registrado no cenário mobile e o desktop registrou CLS de aproximadamente 0,003 durante a observação inicial. São medições locais de diagnóstico. A pontuação de Lighthouse/PageSpeed da versão publicada segue pendente.
