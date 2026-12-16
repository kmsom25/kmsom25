# Guia Rápido — Como Colocar o Site no Ar (GitHub Pages) e no LinkedIn

Siga este passo a passo para publicar a Landing Page da sua equipe na internet gratuitamente e adicionar o projeto ao seu portfólio profissional.

---

## Etapa 1 — Criando o Repositório da Equipe (Sem Alterar o Original)

Escolha **uma** das duas formas abaixo:

### Opção A — Pelo Navegador (`Use this template` • Mais Rápido)
1. Acesse o repositório oficial da oficina e clique no botão verde **`Use this template`** → **`Create a new repository`**.
2. Em **Repository name**, digite o nome do projeto da equipe (ex.: `mvp-ideathon-fasup`).
3. Deixe marcado como **`Public`** (obrigatório para o GitHub Pages gratuito) e clique em **`Create repository`**.

### Opção B — Baixando o ZIP (Se editou no VS Code do laboratório)
1. Baixe o projeto em **`Code` → `Download ZIP`** e extraia a pasta no computador.
2. Edite os arquivos (`index.html`, `style.css`, `README.md`) no VS Code e salve tudo.
3. No GitHub da equipe, clique em **`+` → `New repository`**, dê um nome ao projeto, deixe **`Public`** e clique em **`Create repository`**.
4. Clique em **`uploading an existing file`** e arraste **os arquivos de dentro da pasta** (`index.html`, `style.css`, `script.js`, `README.md` e a pasta `img`) — **não arraste a pasta raiz inteira**, senão o site não abre.
5. Clique em **`Commit changes`**.

---

## Etapa 2 — Ativando o GitHub Pages (Colocando no Ar)

1. Dentro do repositório da sua equipe, clique na aba **`Settings`** (Configurações, no menu superior).
2. No menu lateral esquerdo, clique em **`Pages`**.
3. Em **Build and deployment / Source**, selecione **`Deploy from a branch`**.
4. Em **Branch**, mude de `None` para **`main`**, deixe a pasta como **`/ (root)`** e clique em **`Save`**.
5. Aguarde **1 a 2 minutos** (você pode acompanhar o andamento na aba **`Actions`**).
6. Atualize a página de **Settings → Pages**: vai aparecer uma caixa no topo com o botão **`Visit site`** e o link oficial do projeto (`https://seu-usuario.github.io/nome-do-repo/`).
7. **Copie esse link** e cole no **`README.md`** da equipe!

---

## Etapa 3 — Solução Rápida de Problemas (Se algo der errado)

- **Erro 404 ao abrir o link:** Confira se o arquivo **`index.html`** está na raiz do repositório (solto na tela principal, e não dentro de uma subpasta) e se o nome está todo em letras minúsculas.
- **Imagens do Excalidraw não aparecem no site ou no README:** Verifique se os nomes dos arquivos dentro da pasta `img/` estão escritos exatamente iguais aos do código (diferenciando maiúsculas e minúsculas).
- **Site ainda não atualizou após editar:** Dê um `Ctrl + Shift + R` no navegador para limpar o cache ou aguarde 1 minuto na aba **Actions**.

---

## Etapa 4 — Publicando no LinkedIn (Vitrine Profissional)

1. **Adicione na seção Projetos:**
   - Abra seu perfil no LinkedIn → **`Adicionar seção do perfil` → `Recomendado` → `Adicionar projetos`**.
   - Preencha o nome do MVP, uma descrição curta do problema resolvido e cole o **link do GitHub Pages** no campo de URL.
2. **Faça um post de entrega (Pitch Escrito):**
   - Conte em 3 linhas qual dor real a equipe resolveu no **Ideathon FASUP**.
   - Destaque o que foi aplicado na prática (`if/else`, banco de dados mínimo SQL e LGPD).
   - Anexe um print da Landing Page no ar, marque os colegas da equipe (GTI + ADS) e marque a **@FASUP**.
