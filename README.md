# [Nome do Projeto] — Ideathon FASUP
> **[Escreva aqui a proposta de valor em 1 frase — Ex: Recupere objetos perdidos no campus de forma rápida e segura]**
>
> **Guias de Apoio da Oficina:** [Passo a Passo do Ideathon (`GUIA-IDEATHON.md`)](./GUIA-IDEATHON.md) | [Publicando no GitHub Pages e LinkedIn (`GUIA-DEPLOY-LINKEDIN.md`)](./GUIA-DEPLOY-LINKEDIN.md)

---

## Equipe — Ideathon FASUP (GTI 1º + ADS 3º)
- **Integrante 1 (Curso/Período):** Nome Completo — [LinkedIn](url) | [GitHub](url)
- **Integrante 2 (Curso/Período):** Nome Completo — [LinkedIn](url) | [GitHub](url)
- **Integrante 3 (Curso/Período):** Nome Completo — [LinkedIn](url) | [GitHub](url)
- **Integrante 4 (Curso/Período):** Nome Completo — [LinkedIn](url) | [GitHub](url)
- **Integrante 5 (Opcional):** Nome Completo — [LinkedIn](url) | [GitHub](url)

---

## Bloco 01 — O Problema (Dor Real no Dia a Dia)
- **Cenário / Onde acontece:** [Descreva onde e como o problema ocorre hoje no campus ou no setor escolhido]
- **Problema Real:** [Descreva em 1 ou 2 frases o prejuízo, perda de tempo ou transtorno causado hoje]
- **Público-Alvo:** [Quem sofre com isso e vai usar o sistema?]

---

## Bloco 02 — A Solução (Nosso MVP & 2 Casos de Uso Principais)
- **Solução Proposta (O nosso MVP):** [Explique de forma objetiva o que o sistema faz para resolver esse problema]
- **Caso de Uso 01 (Ação de Entrada):** [Ex: Cadastrar item encontrado no campus]
- **Caso de Uso 02 (Ação de Saída/Consulta):** [Ex: Buscar e reivindicar objeto perdido na vitrine]

---

## Bloco 03 — Justificativa & LGPD na Prática
- **Por que construímos assim:** [Justifique o escopo enxuto e as escolhas de segurança para o usuário]
- **3 Pilares da LGPD aplicados:**
  - **Minimização:** [Por que esses dados são indispensáveis e quais dados sensíveis foram evitados? Ex: *Coletamos apenas nome, matrícula e contato, sem CPF ou endereço*]
  - **Consentimento:** [Como o usuário autoriza o uso na tela? Ex: *Checkbox obrigatório explicando a finalidade exclusiva antes de salvar*]
  - **Descarte:** [Quando os dados pessoais são excluídos ou anonimizados? Ex: *Logo após a entrega/conclusão do atendimento*]

---

## Bloco 04 — Validação do MVP (Lógica, Banco de Dados & Excalidraw)
- **Regra de Decisão (`if / else`):**
  - **Se (`if`):** [Condição principal] → [Ação do sistema]
  - **Senão (`else`):** [Alternativa do sistema / status pendente]
- **Laço de Repetição (`for / while`):**
  - [Explique o que o sistema percorre item por item — Ex: *Para cada registro salvo no banco, exibe um card na vitrine até percorrer toda a lista*]
- **Banco de Dados Mínimo (SQL):**
  - **Tabela `Usuario`:** `id_usuario`, `nome_usuario`, `matricula`, `contato` *(apenas o mínimo necessário)*
  - **Tabela `Item` (ou principal do projeto):** `id_item`, `nome_item`, `descricao`, `local_encontrado`, `data_recebimento`, `usuario_id`
- **Diagramas do Excalidraw (salvos na pasta `img/`):**
  - `01-casos-uso.png` — Tela principal e os 2 casos de uso
  - `02-logica-if-else.png` — Fluxograma da regra de decisão
  - `03-banco-dados.png` — Modelagem das tabelas mínimas (SQL)
  - `04-laco-repeticao.png` — Funcionamento da vitrine em lista
  - `05-lgpd.png` — Fluxo de consentimento e descarte de dados

---

## Bloco 05 & 06 — Entrega, Vitrine e Próximos Passos
- **Link da Landing Page no ar (GitHub Pages):** [Acesse aqui](https://seu-usuario.github.io/nome-do-repositorio/)
- **Como a página representa o MVP:**
  - Exibe a proposta de valor principal no topo (*Hero*).
  - Apresenta os **2 casos de uso**, o **carrossel de fluxo (Excalidraw)** e uma vitrine simulando os cards gerados pelo laço de repetição.
  - Inclui o aviso transparente de **LGPD** e a seção da equipe.
- **Próximos Passos (Evolução pós-Ideathon):**
  - Conectar a interface a um banco de dados SQL real e adicionar notificações automáticas por e-mail/WhatsApp.

---

## Tecnologias Utilizadas
- HTML5 & CSS3 (Landing Page)
- JavaScript (Carrossel dinâmico do Excalidraw)
- Git & GitHub / GitHub Pages (Versionamento e Hospedagem)
- Modelagem Relacional (SQL) & Lógica de Programação

---

## Boas Práticas Aplicadas pela Equipe
- **Organização de Arquivos e Imagens:** Nomes sem espaços ou acentos (ex.: `01-casos-uso.png`, `equipe.jpg`) salvos dentro da pasta `img/`, evitando caminhos locais do computador que quebram no GitHub Pages.
- **Git e Commits Claros:** Commits pequenos e frequentes com mensagens descritivas (ex.: `feat: atualiza textos do hero`, `fix: corrige link do repositorio`, `docs: preenche README do projeto`).
- **Código Limpo (HTML/CSS/JS):** Alteração cuidadosa apenas nos trechos indicados (`TROQUE AQUI`), preservando tags de abertura/fechamento no HTML e aspas/vírgulas nos objetos do `script.js`.
- **LGPD e Segurança:** Uso exclusivo de dados fictícios ou mínimos na vitrine e no banco de dados, sem expor CPF, senhas ou contatos pessoais reais em repositórios públicos.
