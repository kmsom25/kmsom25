Tech Project Canvas — Ideathon FASUP 

Para o README.md do GitHub


#  [NOME DO PROJETO] — Tech Project Canvas
> **Proposta de Valor (1 frase):** [Escreva em 1 frase o que o projeto resolve — será o subtítulo do Hero na Landing Page]
> **Equipe:** [Nomes dos integrantes de GTI 1º Período e ADS 3º Período] | **Evento:** Ideathon FASUP

---

## Bloco 01 — O Problema (Dor Real no Dia a Dia)
* **Cenário atual:** [Descreva onde e como o problema acontece hoje no campus ou no dia a dia]
* **Quem sofre com isso:** [Quem é o usuário afetado diretamente?]
* **Por que isso importa:** [Qual o prejuízo, perda de tempo ou transtorno causado hoje?]

---

## Bloco 02 — A Solução (Nosso MVP & 2 Casos de Uso Principais)
* **Resumo da Solução:** [Explique de forma objetiva como o sistema resolve a dor acima sem complicação]
* **Caso de Uso 01 (Ação de Entrada):** [Ex.: Cadastrar item encontrado no campus informando nome, descrição, local e data]
* **Caso de Uso 02 (Ação de Saída/Consulta):** [Ex.: Buscar objeto na vitrine digital e solicitar a retirada mediante conferência]

---

## Bloco 03 — Justificativa, Lógica & LGPD na Prática
* **Por que construímos assim:** [Justifique o escopo enxuto e as escolhas de segurança para o usuário]
* **Regra de Decisão (`if / else`):** **SE** [condição principal acontecer] → **[ação positiva]**; **SENÃO** → **[ação alternativa / status pendente]**.
* **Banco de Dados Mínimo (SQL):**
  * Tabela `Usuario`: `id`, `nome`, `matricula`, `contato` *(sem CPF ou dados sensíveis)*
  * Tabela `Item` (ou principal do projeto): `id`, `titulo`, `descricao`, `local`, `status`, `id_usuario`
* **3 Pilares da LGPD aplicados:**
  1. **Minimização:** Coletamos apenas os campos estritamente necessários para identificar e contatar o usuário.
  2. **Consentimento:** Checkbox obrigatório na tela informando a finalidade exclusiva de uso do contato.
  3. **Descarte:** Exclusão ou anonimização dos dados de contato logo após a conclusão do atendimento/entrega.

---

## Bloco 04 — Validação do MVP (Excalidraw + Vitrine Funcional)
* **Laço de Repetição na Vitrine (`for / while`):** Para cada registro salvo na tabela principal, o sistema exibe um card na tela até percorrer toda a lista.
* **Evidências Visuais (Diagramas salvos na pasta `img/`):**
  * `01-casos-uso.png` — Tela principal e os 2 casos de uso centrais
  * `02-logica-if-else.png` — Fluxograma da regra de decisão
  * `03-banco-dados.png` — Modelagem das tabelas mínimas (SQL)
  * `04-laco-repeticao.png` — Funcionamento da vitrine em lista
  * `05-lgpd.png` — Fluxo de consentimento e descarte de dados
* **Link da Landing Page no ar (GitHub Pages):** [Cole aqui o link publicado pela equipe]

---

## Bloco 05 — Projeção & Próximos Passos
* **Fase 01 (Persistência Real):** Conectar a interface ao banco de dados SQL real com painel administrativo.
* **Fase 02 (Automação):** Implementar notificações automáticas por e-mail institucional ou WhatsApp.
* **Impacto Esperado:** [Descreva o ganho estimado de agilidade, organização ou redução de perdas quando implantado no campus]

---

## Bloco 06 — Time & Papéis na Entrega
* **[Nome Integrante 1]** — GTI (1º Período) • *Ideação & Pitch (Porta-Voz)*
* **[Nome Integrante 2]** — GTI (1º Período) • *LGPD, Regras & Documentação*
* **[Nome Integrante 3]** — ADS (3º Período) • *Banco de Dados, Lógica & Excalidraw*
* **[Nome Integrante 4]** — ADS (3º Período) • *Landing Page, Piloto de Tela & GitHub Pages*


