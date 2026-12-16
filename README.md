# OptiAgenda FASUP — Ideathon FASUP

> **Transformando agendamentos manuais de Optometria em uma experiência digital, organizada, acessível e segura.**





\


## Sobre o projeto

O **OptiAgenda FASUP** é uma proposta de transformação digital desenvolvida durante o Ideathon da Faculdade FASUP, com o objetivo de modernizar o processo de agendamento de atendimentos do setor de Optometria.

Atualmente, as marcações são realizadas por meio de tabelas preenchidas manualmente. Nossa proposta é substituir esse processo por uma plataforma web centralizada, proporcionando maior organização, agilidade, segurança e eficiência operacional.

**Guias de Apoio da Oficina:**

- [Passo a Passo do Ideathon](./GUIA-IDEATHON.md)
- [Publicando no GitHub Pages e LinkedIn](./GUIA-DEPLOY-LINKEDIN.md)

---

## Equipe — Ideathon FASUP (GTI 1º + ADS 3º)

| Integrante           | Curso/Período | LinkedIn  | GitHub    |
| -------------------- | ------------- | --------- | --------- |
| Nome do integrante 1 | A definir     | A definir | A definir |
| Nome do integrante 2 | A definir     | A definir | A definir |
| Nome do integrante 3 | A definir     | A definir | A definir |
| Nome do integrante 4 | A definir     | A definir | A definir |
| Nome do integrante 5 | A definir     | A definir | A definir |

**Instituição:** Faculdade FASUP

---

## Bloco 01 — O Problema (Dor Real no Dia a Dia)

### Cenário atual

O setor de Optometria da Faculdade FASUP utiliza tabelas preenchidas à mão para registrar e organizar os agendamentos de pacientes.

### Problema real

A ausência de um sistema digital centralizado pode ocasionar:

- Conflitos de horários.
- Duplicidade de agendamentos.
- Perda de informações.
- Erros de preenchimento.
- Dificuldade na consulta das marcações.
- Retrabalho administrativo.
- Demora no gerenciamento dos atendimentos.

### Público-alvo

- Pacientes.
- Colaboradores administrativos.
- Estudantes de Optometria.
- Professores e supervisores.
- Coordenadores do setor.

---

## Bloco 02 — A Solução (Nosso MVP & 2 Casos de Uso Principais)

### Solução proposta

Desenvolver uma plataforma web de agendamento digital que permita registrar, consultar e gerenciar os atendimentos de Optometria da Faculdade FASUP.

### Objetivos do MVP

- Digitalizar os agendamentos.
- Centralizar as informações.
- Evitar conflitos de horários.
- Facilitar a consulta de atendimentos.
- Reduzir o uso de papel.
- Melhorar a experiência dos pacientes.
- Proteger os dados pessoais.

### Caso de Uso 01 — Realizar agendamento

**Ator principal:** Paciente.

1. Acessar a plataforma.
2. Visualizar o aviso de privacidade.
3. Informar nome completo e telefone.
4. Selecionar uma data disponível.
5. Selecionar um horário.
6. Confirmar o agendamento.
7. Aguardar a validação da disponibilidade.
8. Receber o protocolo de agendamento.

### Caso de Uso 02 — Gerenciar agendamentos

**Ator principal:** Colaborador autorizado.

1. Acessar o painel administrativo.
2. Consultar os agendamentos registrados.
3. Filtrar por data, horário ou status.
4. Confirmar, cancelar ou remarcar atendimentos.
5. Atualizar a agenda.

### Funcionalidades previstas

| Funcionalidade                     | Etapa    |
| ---------------------------------- | -------- |
| Cadastro simplificado de pacientes | MVP      |
| Consulta de horários disponíveis   | MVP      |
| Agendamento digital                | MVP      |
| Validação de disponibilidade       | MVP      |
| Painel administrativo simulado     | MVP      |
| Cancelamento e reagendamento       | MVP      |
| Autenticação administrativa real   | Evolução |
| Banco de dados Supabase            | Evolução |
| Notificações por WhatsApp          | Evolução |
| Integração com Google Calendar     | Evolução |
| Dashboard com gráficos             | Evolução |
| Relatórios administrativos         | Evolução |

---

## Bloco 03 — Justificativa & LGPD na Prática

### Por que construímos assim?

O projeto possui um escopo inicial simplificado, direcionado à resolução do principal problema identificado: o gerenciamento manual dos agendamentos.

A proposta prioriza facilidade de utilização, organização das informações, segurança e possibilidade de expansão futura.

### 3 pilares da LGPD aplicados

#### 1. Minimização

Coletar somente os dados necessários para realizar o agendamento:

- Nome completo.
- Telefone para contato.
- Data do atendimento.
- Horário do atendimento.

O MVP não necessita de CPF, endereço residencial, diagnósticos, exames ou histórico clínico.

#### 2. Consentimento e transparência

Apresentar um aviso de privacidade informando a finalidade da coleta e do tratamento dos dados pessoais.

A instituição deverá definir a base legal adequada ao tratamento das informações, considerando a natureza dos dados e utilizando consentimento quando aplicável.

#### 3. Descarte

Excluir ou anonimizar os dados pessoais quando não forem mais necessários, respeitando as obrigações legais e a política de retenção da instituição.

### Segurança da informação

- Utilização de dados fictícios na demonstração pública.
- Autenticação para acesso administrativo na versão de produção.
- Controle de acesso por perfil.
- Armazenamento seguro no back-end.
- Comunicação por HTTPS.
- Proteção de credenciais e chaves privadas.
- Aplicação futura de Row Level Security (RLS).

**Importante:** dados pessoais reais nunca deverão ser armazenados nos arquivos públicos do front-end ou publicados no GitHub.

---

## Bloco 04 — Validação do MVP (Lógica, Banco de Dados & Excalidraw)

### Regra de decisão — if/else

O sistema deverá verificar a disponibilidade do horário antes de registrar um atendimento.

- **IF:** se o horário estiver disponível, registrar o agendamento.
- **ELSE:** se o horário estiver ocupado, informar a indisponibilidade e solicitar outro horário.

Exemplo de lógica em JavaScript:

```javascript
if (horarioDisponivel) {
    salvarAgendamento();
    exibirConfirmacao();
} else {
    exibirMensagem("Horário indisponível.");
}
```

Na versão de produção, a disponibilidade também deverá ser validada no banco de dados para impedir reservas simultâneas da mesma vaga.

### Laço de repetição — for/while

O sistema percorre os registros de agendamentos e apresenta cada atendimento em um card ou linha da tabela administrativa.

```javascript
for (let i = 0; i < agendamentos.length; i++) {
    exibirCard(agendamentos[i]);
}
```

### Banco de dados mínimo — SQL

#### Tabela Paciente

| Campo         | Tipo        | Restrição |
| ------------- | ----------- | --------- |
| id_paciente   | UUID        | PK        |
| nome_completo | VARCHAR     | NOT NULL  |
| telefone      | VARCHAR     | NOT NULL  |
| data_cadastro | TIMESTAMPTZ | NOT NULL  |

#### Tabela Horario

| Campo            | Tipo    | Restrição |
| ---------------- | ------- | --------- |
| id_horario       | UUID    | PK        |
| data_atendimento | DATE    | NOT NULL  |
| hora_atendimento | TIME    | NOT NULL  |
| ativo            | BOOLEAN | NOT NULL  |

#### Tabela Agendamento

| Campo          | Tipo        | Restrição |
| -------------- | ----------- | --------- |
| id_agendamento | UUID        | PK        |
| paciente_id    | UUID        | FK        |
| horario_id     | UUID        | FK        |
| status         | VARCHAR     | NOT NULL  |
| protocolo      | VARCHAR     | UNIQUE    |
| data_criacao   | TIMESTAMPTZ | NOT NULL  |

### Relacionamentos

- Paciente → Agendamento (1\:N).
- Horário → Agendamento (1\:N, considerando o histórico).
- Cada horário permite somente uma reserva ativa por vaga.

### Status dos agendamentos

- Pendente.
- Confirmado.
- Concluído.
- Cancelado.
- Não compareceu.

### Regras de negócio

- Não permitir agendamentos em horários passados.
- Não permitir reservas ativas duplicadas para a mesma vaga.
- Permitir a liberação de vagas após cancelamento.
- Gerar um protocolo único para cada agendamento.
- Restringir o acesso aos dados pessoais.
- Permitir o gerenciamento por colaboradores autorizados.

### Diagramas do Excalidraw

Os diagramas abaixo representam a documentação visual planejada para o projeto.

| Diagrama                       | Arquivo                                                        |
| ------------------------------ | -------------------------------------------------------------- |
| Casos de uso                   | [01-casos-uso.png](./img/01-casos-uso.png)                     |
| Lógica de decisão              | [02-logica-if-else.png](./img/02-logica-if-else.png)           |
| Banco de dados                 | [03-banco-dados.png](./img/03-banco-dados.png)                 |
| Laço de repetição              | [04-laco-repeticao.png](./img/04-laco-repeticao.png)           |
| LGPD                           | [05-lgpd.png](./img/05-lgpd.png)                               |
| Arquitetura do sistema (extra) | [06-arquitetura-sistema.png](./img/06-arquitetura-sistema.png) |

**Ferramenta de modelagem:** [Excalidraw](https://excalidraw.com/)

---

## Bloco 05 & 06 — Entrega, Vitrine e Próximos Passos

### Landing Page

**Link de acesso:** disponível após a publicação no GitHub Pages.

### Como a página representa o MVP

- Apresentação da proposta de valor.
- Contextualização do problema.
- Demonstração do agendamento digital.
- Apresentação dos dois casos de uso.
- Calendário de horários disponíveis.
- Vitrine com agendamentos fictícios.
- Carrossel com os diagramas do Excalidraw.
- Apresentação da equipe.
- Aviso de privacidade e LGPD.

### Comparativo entre o cenário atual e a solução proposta

| Processo atual                 | OptiAgenda FASUP        |
| ------------------------------ | ----------------------- |
| Tabelas preenchidas à mão      | Agenda digital          |
| Consulta manual                | Consulta centralizada   |
| Conferência manual de horários | Validação automatizada  |
| Risco de perda de registros    | Armazenamento protegido |
| Controle manual de marcações   | Painel administrativo   |
| Dependência de papel           | Processo digital        |

---

## Tecnologias utilizadas

### Tecnologias previstas para o MVP

- **HTML5:** estrutura das páginas.
- **CSS3:** estilização e responsividade.
- **JavaScript:** lógica e interatividade.
- **Excalidraw:** diagramas e modelagem.
- **SQL:** modelagem relacional.
- **Git:** versionamento.
- **GitHub:** gerenciamento do repositório.
- **GitHub Pages:** hospedagem da demonstração.

### Tecnologias previstas para evolução

- **Supabase:** infraestrutura de back-end.
- **PostgreSQL:** banco de dados relacional.
- **Supabase Auth:** autenticação.
- **Row Level Security:** segurança e permissões.
- **Google Calendar API:** integração com calendário.
- **WhatsApp Business Platform:** notificações.
- **Chart.js:** gráficos e indicadores administrativos.

---

## Estrutura do projeto

Estrutura de arquivos planejada:

```text
optiagenda-fasup/
│
├── README.md
├── GUIA-IDEATHON.md
├── GUIA-DEPLOY-LINKEDIN.md
├── index.html
├── style.css
├── script.js
├── .gitignore
│
├── img/
│   ├── logo.png
│   ├── equipe.jpg
│   ├── 01-casos-uso.png
│   ├── 02-logica-if-else.png
│   ├── 03-banco-dados.png
│   ├── 04-laco-repeticao.png
│   ├── 05-lgpd.png
│   └── 06-arquitetura-sistema.png
│
└── diagramas/
    ├── 01-casos-uso.excalidraw
    ├── 02-logica-if-else.excalidraw
    ├── 03-banco-dados.excalidraw
    ├── 04-laco-repeticao.excalidraw
    ├── 05-lgpd.excalidraw
    └── 06-arquitetura-sistema.excalidraw
```

---

## Como executar o projeto

Após a implementação dos arquivos do MVP:

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Acessar a pasta do projeto

```bash
cd optiagenda-fasup
```

### 3. Executar a aplicação

Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão Live Server do Visual Studio Code.

A demonstração inicial será executada sem a necessidade de um banco de dados real.

---

## Objetivos de Desenvolvimento Sustentável (ODS)

O projeto está alinhado aos seguintes Objetivos de Desenvolvimento Sustentável da ONU:

| ODS                                          | Contribuição do projeto                                                 |
| -------------------------------------------- | ----------------------------------------------------------------------- |
| ODS 3 — Saúde e Bem-Estar                    | Facilitar o acesso e a organização dos atendimentos de saúde visual.    |
| ODS 4 — Educação de Qualidade                | Aplicar conhecimentos acadêmicos na resolução de problemas reais.       |
| ODS 9 — Indústria, Inovação e Infraestrutura | Promover inovação e transformação digital nos processos institucionais. |
| ODS 12 — Consumo e Produção Responsáveis     | Incentivar a redução do uso de papel por meio da digitalização.         |

---

## Resultados esperados

- Redução de conflitos de horários.
- Redução do retrabalho administrativo.
- Maior organização dos agendamentos.
- Redução do consumo de papel.
- Agilidade na consulta das informações.
- Melhoria na experiência dos pacientes.
- Maior segurança no tratamento dos dados.

Os resultados deverão ser avaliados durante os testes e a eventual implantação piloto.

---

## Roadmap — Etapas do projeto

### Fase 01 — Planejamento

- [x] Identificação inicial do problema.
- [x] Definição da proposta de solução.
- [x] Definição do nome do projeto.
- [x] Definição dos casos de uso.
- [x] Documentação inicial.
- [ ] Validação dos requisitos com o setor de Optometria.

### Fase 02 — Modelagem

- [ ] Diagrama de casos de uso.
- [ ] Fluxograma if/else.
- [ ] Modelagem do banco de dados.
- [ ] Fluxograma do laço de repetição.
- [ ] Fluxograma LGPD.
- [ ] Diagrama de arquitetura.

### Fase 03 — Desenvolvimento

- [ ] Criação da identidade visual.
- [ ] Desenvolvimento da Landing Page.
- [ ] Desenvolvimento do formulário.
- [ ] Desenvolvimento do painel administrativo simulado.
- [ ] Implementação das validações.
- [ ] Testes de responsividade e acessibilidade.

### Fase 04 — Entrega

- [x] Testes de funcionalidades.
- [ ] Publicação no GitHub Pages.
- [ ] Preparação do pitch.
- [ ] Apresentação no Ideathon.
- [ ] Divulgação no LinkedIn.

### Fase 05 — Evolução pós-Ideathon

- [ ] Integração com Supabase.
- [ ] Implementação do banco de dados PostgreSQL.
- [ ] Autenticação de usuários.
- [ ] Implementação de políticas RLS.
- [ ] Integração com Google Calendar.
- [ ] Notificações por WhatsApp e e-mail.
- [ ] Dashboard com gráficos.
- [ ] Relatórios administrativos.
- [ ] Implantação piloto mediante aprovação institucional.

---

## Boas práticas aplicadas pela equipe

- Organização de arquivos e imagens.
- Separação entre front-end e back-end.
- Código limpo e organizado.
- Versionamento de código.
- Commits pequenos e descritivos.
- Responsividade.
- Acessibilidade digital.
- Privacidade desde a concepção.
- Minimização de dados pessoais.
- Utilização de informações fictícias em ambientes públicos.

### Padrão de commits

| Prefixo   | Finalidade                  |
| --------- | --------------------------- |
| feat:     | Nova funcionalidade         |
| fix:      | Correção de erro            |
| docs:     | Atualização da documentação |
| style:    | Alteração visual            |
| refactor: | Refatoração de código       |
| test:     | Implementação de testes     |
| chore:    | Manutenção do projeto       |

Exemplos:

```bash
feat: adiciona formulario de agendamento
fix: corrige validacao de horarios
docs: atualiza README do projeto
style: melhora layout administrativo
```

---

## Contribuições

Projeto acadêmico desenvolvido colaborativamente pelos integrantes da equipe do Ideathon FASUP.

Sugestões, melhorias e correções poderão ser organizadas por meio de Issues e Pull Requests no GitHub.

---

## Licença

A licença do projeto será definida pela equipe, considerando as orientações da instituição.

---

## Agradecimentos

Agradecemos à Faculdade FASUP, aos professores, coordenadores, estudantes e profissionais envolvidos na iniciativa do Ideathon, que incentiva a inovação tecnológica e a resolução de problemas reais por meio da colaboração acadêmica.

---

## OptiAgenda FASUP

**Menos papel. Mais organização. Melhor atendimento.**

Tecnologia a serviço da educação e da saúde visual.

Desenvolvido para o Ideathon FASUP — 2026.
