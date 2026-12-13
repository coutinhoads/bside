# AGENTS.md — bside

Regras para agentes de IA e colaboradores neste repositório. Idioma de trabalho: pt-BR.

## Objetivo
Landing page do Bside (criação de sites e landing pages que vendem). Página de vendas do próprio Coutinho; qualquer mudança de copy, preço ou oferta precisa de aprovação dele.

## Estrutura
- `index.html` — página principal.
- `assets/`, `css/`, `js/` — mídia, estilos e scripts.
- `docs/` — documentação do projeto.
- `LEIA-ME.md` — notas completas do projeto; `DESIGN.md` — referência visual. Leia os dois antes de mexer no visual ou na copy.
- `README.md` — apresentação pública resumida.
- `.github/workflows/security.yml` — Gitleaks somente leitura; `.github/dependabot.yml` — Actions semanal; `SECURITY.md` — reporte de vulnerabilidades.
- HTML/CSS/JS estático, sem build. Não introduzir framework ou build sem aprovação.

## Convenções
- Commits em Conventional Commits (ex.: `docs:`, `ci(security):`, `feat:`).
- Textos visíveis em pt-BR; manter tom e posicionamento definidos no `LEIA-ME.md`/`DESIGN.md`.
- Mudanças pequenas e revisáveis; salvar incrementalmente; não apagar nada sem aprovação.

## Segurança (inegociável)
- Nunca commitar `.env`, chave, token, senha ou qualquer segredo — nem em código, README, issue ou PR. Segredo vai para variáveis de ambiente / GitHub Secrets.
- Não expor dado de cliente: contato, métrica ou detalhe de integração só entra se for público e autorizado.
- Se encontrar segredo exposto, não copie o valor: reporte apenas arquivo e tipo e avise o Coutinho para rotacionar.
- Manter `.gitignore`, Gitleaks, secret scanning e push protection ativos.

## Aprovação prévia do Coutinho
Pedir aprovação antes de: publicar/deployar, apagar qualquer coisa, mudar visibilidade do repositório, enviar mensagem a terceiros, gastar dinheiro, mudar preço/oferta ou alterar site de cliente no ar.

## Regras de tráfego e mensuração (quando aplicável)
- Decisão com janela de 7 dias: não julgar campanha/conjunto por um dia isolado; avaliar o período de 7 dias.
- Respeitar o teto de orçamento por cliente definido pelo Coutinho; nunca ultrapassar sem aprovação.
- Nunca pausar campanha/conjunto com ROAS positivo sem aprovação explícita.
- `Contact` é diferente de `Lead`: contato iniciado não é lead qualificado; não misturar os eventos nem as métricas.
- Todo evento de conversão deve ter `event_id` único (deduplicação entre navegador e servidor); nunca reutilizar `event_id`.
