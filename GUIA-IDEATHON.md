# Guia Prático — Como Estruturar e Publicar seu MVP (Ideathon FASUP)

Este guia foi feito para servir como consulta rápida durante a oficina. Siga os **5 passos** abaixo na ordem para sair da ideia no papel até a publicação no GitHub Pages e no LinkedIn.

---

## Passo 1 — Escolha uma Dor Real e Enxuta (15 min)
Não tente criar o "novo Uber" ou um sistema cheio de telas. Foque em **um problema específico** que você consegue resolver com **uma vitrine web e duas ações**.

- **Pergunte à equipe:**
  1. *Onde* esse problema acontece hoje? (Campus, bairro, UBS, comércio local?)
  2. *Quem* perde tempo, dinheiro ou oportunidade com isso?
  3. *Qual* é a menor versão possível que já resolve essa dor hoje?

> **Exemplo de Referência (TechFounder — Achados e Perdidos):** Alunos esquecem garrafas e carregadores no campus e não há onde consultar. Solução: uma vitrine web simples para registrar o item encontrado e permitir que o dono solicite a retirada.

### 💡 Sugestões de Temas (Caso a equipe queira inspiração)
Todos os temas abaixo funcionam com a **exata mesma estrutura** (Vitrine + `if/else` + 2 tabelas SQL + LGPD):

- **🎓 Educação — Radar de Evasão:** Alunos sinalizam dificuldades críticas em 3 cliques para a coordenação agir antes do trancamento.
- **🏥 Saúde — Pré-Triagem de Retorno:** Pacientes enviam status de exames e sintomas antes da consulta para priorizar casos urgentes.
- **🌾 Agricultura — Compra Coletiva & Pragas:** Produtores registram focos de praga e demandas; atingindo o lote mínimo, libera compra conjunta.
- **🏙️ Urbanismo — Alerta de Risco Urbano:** Moradores reportam árvore na fiação ou bueiro entupido para despacho preventivo antes da chuva.
- **🤝 Social & Logística — Banco de Alimentos:** Mercados publicam excedentes perecíveis do dia para instituições retirarem antes do vencimento.
- **♻️ Sustentabilidade — Coleta de E-Lixo:** Moradores registram eletrônicos para descarte; ao atingir o volume mínimo da rota, aciona cooperativas locais.

---

## Passo 2 — Desenhe o Mapa Técnico no Excalidraw (30 min)
Antes de mexer no código, valide a lógica da solução desenhando **5 quadros simples** no [Excalidraw](https://excalidraw.com/) (e exporte cada um como PNG para a pasta `img/`):

1. **Casos de Uso (2 ações):**
   - **Ação 01 (Entrada):** Quem cadastra o dado? (Ex.: *Cadastrar item encontrado*).
   - **Ação 02 (Saída/Consulta):** Quem consulta ou solicita? (Ex.: *Reivindicar item na vitrine*).
2. **Regra de Decisão (`if / else`):**
   - Qual condição libera ou bloqueia o fluxo?
   - *Exemplo:* **SE** confirmar os dados do objeto → **Libera retirada**; **SENÃO** → **Mantém status Pendente**.
3. **Banco de Dados Mínimo (SQL):**
   - Modele apenas **2 tabelas** ligadas por chave (`id`):
     - `Usuario`: `id_usuario`, `nome`, `matricula`, `contato`
     - `Item` (ou entidade principal): `id_item`, `titulo`, `descricao`, `local`, `status`, `usuario_id`
4. **Laço de Repetição (`for / while`):**
   - Explique como a vitrine funciona: *"Para cada registro salvo na tabela principal, o sistema monta um card visual na tela até chegar ao último item da lista."*
5. **LGPD na Prática (3 pilares):**
   - **Minimização:** Peça só o essencial (nada de CPF, RG ou endereço).
   - **Consentimento:** Coloque um checkbox obrigatório explicando por que o contato está sendo pedido.
   - **Descarte:** Defina quando o dado pessoal será apagado (ex.: *logo após a entrega do item*).

---

## Passo 3 — Documente no `README.md` (25 min)
O `README.md` é a capa do seu projeto para recrutadores e avaliadores.

1. Abra o arquivo **`TEMPLATE-README.md`** neste repositório.
2. Clique no botão **`Raw`** (ou no ícone de **copiar** no canto superior direito da caixa de texto).
3. Cole todo o conteúdo dentro do **`README.md`** do repositório da sua equipe.
4. Substitua tudo que estiver entre colchetes `[ ... ]` pelas informações do seu projeto.
5. Suba os prints do Excalidraw na pasta **`img/`** com os nomes indicados no template (`01-casos-uso.png`, `02-logica-if-else.png`, etc.).

---

## Passo 4 — Adapte a Landing Page e Publique no GitHub Pages (45 min)
Você não precisa programar a vitrine do zero: use os arquivos **`index.html`**, **`style.css`** e **`script.js`** deste repositório como base.

1. **No `index.html`:**
   - Troque o título, a proposta de valor (1 frase) e os textos dos 6 blocos para o tema da sua equipe.
   - Atualize os nomes dos integrantes no rodapé/seção de equipe.
2. **No `style.css` (opcional):**
   - Ajuste as cores principais (`:root`) para combinar com a identidade do seu projeto.
3. **Colocando no ar (GitHub Pages):**
   - No repositório da equipe, vá em **Settings → Pages**.
   - Em **Build and deployment / Source**, selecione **Deploy from a branch**.
   - Escolha a branch **`main`** e a pasta **`/ (root)`**, depois clique em **Save**.
   - Aguarde 1 a 2 minutos, atualize a página e copie o link gerado (`https://seu-usuario.github.io/nome-do-repo/`).
   - Cole esse link de volta no seu **`README.md`**!

---

## Passo 5 — Divida o Pitch (3 min) e Publique no LinkedIn (15 min)
- **Na apresentação (3 minutos por equipe):**
  - **1 min:** Dor real e proposta de valor (Bloco 1 e 2).
  - **1 min:** Como funciona por dentro — `if/else`, SQL mínimo e LGPD (Bloco 3 e 4).
  - **1 min:** Demonstração da Landing Page no ar e próximos passos (Bloco 5 e 6).
- **No LinkedIn (Portfólio ativo):**
  - Adicione o projeto na seção **Projetos** do seu perfil com o link do GitHub Pages.
  - Faça um post curto contando o problema resolvido no **Ideathon FASUP**, marque os colegas da equipe e a **@FASUP**.

---

## Checklist Final Antes da Entrega
- [ ] Repositório público criado na conta da equipe (via *Use this template* ou *Download ZIP*)
- [ ] `README.md` preenchido com os 6 blocos do Tech Project Canvas
- [ ] Diagramas do Excalidraw salvos na pasta `img/`
- [ ] Landing Page (`index.html`) adaptada ao tema da equipe
- [ ] Link do **GitHub Pages** funcionando e colado no `README.md`
- [ ] Projeto publicado no **LinkedIn**
