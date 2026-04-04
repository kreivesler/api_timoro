# Catálogo Comercial - Timoro SaaS (Planos Padrões)

O modelo de negócios do Back-End roda de forma "Híbrida" gerenciando pagamentos tanto para empresas parceiras quanto para Usuários avulsos num mesmo Webhook, maximizando a fonte de rendimento do projeto. As UUIDs (`id`) de cada plano são "Hardcoded" e sincronizadas para evitar problemas de perda em deploy de produção.

## 💼 Modelagem B2B (Para Empresas / Recrutadores)

Estes planos limitam intensamente o volume financeiro e computacional que a empresa pode arrancar do seu Software.

### 1. Starter (Gratuito - "A Isca")
- **Valor:** R$ 0,00
- **Limitações Brutais:** Só permite hospedar **1 Vaga** ativa por vez e restringe o funil a míseros **15 Candidatos** visíveis.
- **Punho de Ferro da I.A:** A Trava de Inteligência Artificial (`has_ai_screening: false`) bloqueia totalmente relatórios e notas do Google Gemini. Eles terão que ler os CVs dos 15 candidatos da amostra grátis manualmente. Ocultar o Score Inteligente com a palavra *"Bloqueado neste plano"* incentiva o upgrade passivo.

### 2. Essencial (Pagante)
- **Valor:** R$ 497,00 mensais
- **Aperto Folgado:** Permite manter **5 vagas** simultâneas e destrava uma lista contendo os **100 primeiros Candidatos** por vaga.
- **Destrave IA:** A pontuação Generativa da Google passa a julgar e ranquear os 100 candidatos em background. A empresa foca literalmente apenas no "Top 5" ranqueado para agendar entrevistas, poupando a eles 2 semanas de trabalho braçal do setor de HR.

### 3. Avançado (Pagante)
- **Valor:** R$ 897,00 mensais
- **Volumoso:** Comporta **15 Vagas** e abre o leque para caçar até **500 Candidatos** de uma só tacada por vaga.
- **IA Total:** Todo o contingente é avaliado pela Visão GenAI instantaneamente. Altamente recomendado para empresas médias.

### 4. Elite Corporativo
- **Valor:** R$ 1.997,00
- **Limites Ilimitados:** Sem amarras. (A API seta `999` vagas e `9999` CVs virtuais no limitador). 
- Foco em empresas gigantescas que desejam escoar rios de currículos semanalmente terceirizada pelo seu cérebro GenAI.

---

## 🙋‍♂️ Modelagem B2C (Candidatos VIPs)
Este não é gerenciado pela tabela de limite de Vagas. Este modifica diretamente a coluna `is_premium` e `ai_daily_usage` do Cidadão no banco da `Users` da plataforma.

### 5. Timoro Premium Candidato
- **Valor Unificado:** R$ 49,90 / Mês
- **O Fator Ouro - Algoritmo Desigual:** O backend foi brutalmente desenhado para favorecer Pagantes. As listagens do Recrutador em `search.service.js` sempre priorizam forçadamente exibir a foto do Candidato Pagante acesas no **TOPO do Feed**, independentemente da fila do Cidadão Gratuito. Aumenta milagrosamente as chances dele ser notado por uma empresa antes da verba acabar.
- **Mentor CV por GenAI:** O candidato recebe exatas **20 requisições diárias (renovadas à meia-noite)** para invocar a I.A do Google sugerindo dicas de "O que adicionar ou melhorar" no resumo dele especificamente cruzado com os requisitos secretos de uma tal vaga. Para você não levar nenhum prejuízo, a cota de 20 garante que um robô não consumirá os seus Tokens no Google atirando requisições infinitamente.
