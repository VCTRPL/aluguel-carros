---

# 🏷️ AlugaFácil: Sistema de Aluguel de Automóveis 🚗

> [!NOTE]
> Sistema web para gerenciar **pedidos de aluguel de automóveis**, da solicitação do cliente até a **análise financeira** feita por empresas e bancos, com concessão opcional de **contrato de crédito**.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        O <b>AlugaFácil</b> centraliza o processo de aluguel de automóveis em um só lugar. <b>Clientes</b> se cadastram informando seus vínculos de emprego e rendimentos, cadastram seus veículos e fazem <i>pedidos de aluguel</i>, acompanhando o status de cada um. <b>Agentes</b>, que podem ser <i>empresas</i> ou <i>bancos</i>, consultam os pedidos pendentes, analisam a situação financeira do cliente e registram um parecer de <i>aprovação</i> ou <i>reprovação</i>. Bancos ainda podem conceder um <b>contrato de crédito</b> para pedidos aprovados. O projeto foi desenvolvido em três sprints, combinando <b>modelagem UML</b> e implementação de um protótipo funcional em arquitetura <b>MVC</b> com <b>Node.js</b> e <b>MongoDB</b>.
      </div>
    </td>
    <td>
      <div>
        <img src="docs/logo.svg" alt="Logo do AlugaFácil" width="120px"/>
      </div>
    </td>
  </tr>
</table>

---

## 🚧 Status do Projeto

[![Versão](https://img.shields.io/badge/Versão-v1.0.0-blue?style=for-the-badge)](https://github.com/VCTRPL/aluguel-carros/releases) ![Node.js](https://img.shields.io/badge/Node.js-24-007ec6?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-5.3-007ec6?style=for-the-badge&logo=express&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-007ec6?style=for-the-badge&logo=mongodb&logoColor=white) ![Mongoose](https://img.shields.io/badge/Mongoose-9.13-007ec6?style=for-the-badge&logo=mongoose&logoColor=white) ![EJS](https://img.shields.io/badge/EJS-7.0-007ec6?style=for-the-badge&logo=ejs&logoColor=white) ![GitHub last commit](https://img.shields.io/github/last-commit/VCTRPL/aluguel-carros?style=for-the-badge&logo=clockify) ![GitHub repo size](https://img.shields.io/github/repo-size/VCTRPL/aluguel-carros?style=for-the-badge&logo=files)

✅ **Concluído (Sprint 3):** protótipo funcional com todas as funcionalidades obrigatórias e os CRUDs de automóveis, agentes e contratos de crédito.

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
  - [Perfis e permissões](#perfis-e-permissões)
  - [Status do pedido](#status-do-pedido)
  - [Regras de negócio](#regras-de-negócio)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
  - [Decisões arquiteturais](#decisões-arquiteturais)
  - [Diagramas UML](#diagramas-uml)
  - [Evolução dos modelos entre as sprints](#evolução-dos-modelos-entre-as-sprints)
- [Instalação e Execução](#-instalação-e-execução)
  - [Pré-requisitos](#pré-requisitos)
  - [Variáveis de Ambiente](#-variáveis-de-ambiente)
  - [Instalação de Dependências](#-instalação-de-dependências)
  - [Inicialização do Banco de Dados (MongoDB)](#-inicialização-do-banco-de-dados-mongodb)
  - [Como Executar a Aplicação](#-como-executar-a-aplicação)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Testes](#-testes)
- [Limitações e Pendências Conhecidas](#-limitações-e-pendências-conhecidas)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 🔗 Links Úteis
* 💻 **Repositório:** [github.com/VCTRPL/aluguel-carros](https://github.com/VCTRPL/aluguel-carros)
* 📖 **Documentação UML:** [pasta `docs/uml`](docs/uml), com uma subpasta por sprint
* 📝 **Histórias de Usuário:** [versão inicial (Sprint 1)](docs/uml/sprint1/historias-de-usuario.md) e [versão final (Sprint 3)](docs/uml/sprint3/historias-de-usuario.md)

> A aplicação não possui demo online; ela é executada localmente (veja [Instalação e Execução](#-instalação-e-execução)).

---

## 📝 Sobre o Projeto

**Por que existe:** o aluguel de um automóvel envolve três partes: o cliente que quer alugar, a empresa que analisa se o cliente tem condições de pagar e, às vezes, um banco que financia o valor. Sem um sistema, esse processo depende de planilhas, e-mails e ligações, e o cliente não sabe em que etapa o pedido está.

**Qual problema resolve:** o sistema organiza o fluxo do pedido de aluguel em etapas claras (*em análise → aprovado/reprovado → contrato em execução*), registra **quem** fez cada análise e **por quê**, e permite que o cliente acompanhe o status a qualquer momento.

**Contexto:** projeto acadêmico da disciplina **Desenvolvimento e Integração de Aplicações Web**, ministrada pelo Prof. Dr. João Paulo Aramuni, desenvolvido em três sprints evolutivas:

| Sprint | Entrega |
|---|---|
| **Sprint 1: Modelagem** | Diagramas de casos de uso, classes e pacotes; histórias de usuário |
| **Sprint 2: Primeiro incremento** | Diagramas revisados, diagrama de componentes, estrutura MVC e CRUD de clientes com MongoDB |
| **Sprint 3: Protótipo funcional** | Login por perfil, automóveis, agentes, pedidos, avaliação financeira, contrato de crédito e diagramas finais |

**Onde pode ser utilizado:** locadoras de veículos, concessionárias que oferecem aluguel e instituições financeiras que financiam aluguéis.

---

## ✨ Funcionalidades Principais

- 🔐 **Autenticação e perfis:** cadastro, login e logout; cada usuário é **Cliente** ou **Agente** (Empresa ou Banco), e o menu e as permissões mudam conforme o perfil.
- 👤 **CRUD de clientes:** nome, CPF, RG, endereço, profissão e até **3 vínculos empregatícios** com seus rendimentos; a renda total é calculada automaticamente.
- 🏢 **CRUD de agentes:** nome, CNPJ, endereço e tipo (**Empresa** ou **Banco**).
- 🚗 **CRUD de automóveis:** marca, modelo, ano, placa (formato antigo ou Mercosul), matrícula (RENAVAM ou chassi) e proprietário (cliente, empresa ou banco).
- 📋 **Pedidos de aluguel:** o cliente cria, consulta, edita e cancela os **próprios** pedidos e acompanha o status e o histórico.
- 📊 **Avaliação financeira:** o agente consulta os pedidos pendentes, vê os rendimentos do cliente e registra o parecer (aprovado ou reprovado) com justificativa; o status do pedido é atualizado.
- ✅ **Execução do contrato:** o agente que aprovou o pedido confirma a execução do contrato.
- 💰 **Contrato de crédito:** bancos concedem crédito (valor financiado e prazo) a pedidos aprovados e alteram a situação do contrato (ativo, quitado ou cancelado).
- 🌱 **Dados de exemplo:** script que popula o banco com usuários, veículos e pedidos em todos os status.

### Perfis e permissões

| Funcionalidade | Visitante | Cliente | Agente Empresa | Agente Banco |
|---|:-:|:-:|:-:|:-:|
| Cadastrar-se | ✓ | | | |
| Manter os próprios dados | | ✓ | ✓ | ✓ |
| Listar clientes | | | ✓ | ✓ |
| Manter os próprios automóveis | | ✓ | ✓ | ✓ |
| Criar, editar e cancelar os próprios pedidos | | ✓ | | |
| Consultar pedidos pendentes e avaliar | | | ✓ | ✓ |
| Colocar em execução (pedido que aprovou) | | | ✓ | ✓ |
| Conceder contrato de crédito | | | | ✓ |

### Status do pedido

| Status | Significado | Quem altera |
|---|---|---|
| **Em análise** | Pedido criado, aguardando avaliação | Cliente, ao criar o pedido |
| **Aprovado** | Aprovado financeiramente | Agente, ao avaliar |
| **Reprovado** | Recusado na análise financeira | Agente, ao avaliar |
| **Cancelado** | Cancelado pelo cliente | Cliente, a partir de *Em análise* ou *Aprovado* |
| **Contrato em execução** | Aprovado e confirmado para execução | Agente responsável, a partir de *Aprovado* |

Não foram criados status adicionais. As transições permitidas estão no [diagrama de estados](docs/uml/sprint3/estados-pedido.png) e são verificadas pelos métodos do model `PedidoAluguel`.

### Regras de negócio

| Regra do enunciado | Onde está no código |
|---|---|
| 1. Apenas usuários cadastrados usam o sistema | Middleware `exigirLogin` em `src/middlewares/auth.js` |
| 2. O cliente só mexe nos próprios pedidos | Busca filtrada pelo cliente logado (`buscarMeuPedido` em `pedidoController.js`) |
| 3. Pedido cancelado não pode ser aprovado nem executado | Métodos `registrarAvaliacao()` e `colocarEmExecucao()` em `PedidoAluguel.js` |
| 4. Apenas agentes realizam avaliações | Middleware `exigirPerfil('Agente')` em `avaliacaoRoutes.js` |
| 5. A avaliação registra o agente que a realizou | Subdocumento `avaliacao.agente`, preenchido com o usuário da sessão |
| 6. No máximo 3 vínculos de rendimento | `validate` do campo `empregos` em `Cliente.js` |
| 7. Contrato de crédito só por agente do tipo banco | Gancho `pre('validate')` em `ContratoCredito.js` |
| 8. Automóvel com proprietário identificado | Campo `proprietario` obrigatório, referenciando `Usuario`, em `Automovel.js` |

**Regras adicionais definidas no projeto:**
- Só pedidos *Em análise* podem ser editados; só pedidos *Em análise* ou *Aprovados* podem ser cancelados.
- Só o agente que aprovou o pedido (agente responsável) pode colocá-lo em execução.
- Cada pedido tem no máximo um contrato de crédito, e o crédito só é concedido a pedidos *Aprovados*.
- Cancelar um pedido com contrato ativo também cancela o contrato.
- Automóveis e clientes que possuem pedidos não podem ser excluídos, para preservar o histórico.

**Dados mínimos do agente** (definidos conforme pedido no enunciado): nome (razão social), e-mail, senha e endereço, herdados de Usuário, mais **CNPJ** (14 dígitos, único) e **tipo** (`EMPRESA` ou `BANCO`).

---

## 🛠 Tecnologias Utilizadas

Recomenda-se o uso das versões listadas (ou superiores).

### 💻 Front-end

* **Templates (camada View):** EJS 7, renderizado no servidor
* **Linguagem:** HTML5 e JavaScript
* **Estilização:** Pico CSS 2 (via CDN)

### 🖥️ Back-end

* **Linguagem/Runtime:** Node.js 24
* **Framework:** Express 5
* **Banco de Dados:** MongoDB (MongoDB Atlas)
* **ODM:** Mongoose 9 (schemas, validações e regras de negócio)
* **Autenticação:** sessão com `express-session` e senhas com hash `bcryptjs`
* **Outros:** `method-override` (PUT e DELETE em formulários HTML), `dotenv` (variáveis de ambiente), `nodemon` (desenvolvimento)

### ⚙️ Infraestrutura & Ferramentas

* **Cloud:** MongoDB Atlas (cluster gratuito M0)
* **Modelagem:** PlantUML
* **Versionamento:** Git e GitHub, com tags por sprint (`sprint-1`, `sprint-2`, `sprint-3`)

---

## 🏗 Arquitetura

O sistema é um **monólito web em arquitetura MVC**. O servidor Express recebe as requisições do navegador, executa a lógica e devolve as páginas HTML já prontas (renderização no servidor).

| Camada | Pasta | Responsabilidade |
|---|---|---|
| **Model** | `src/models` | Schemas do Mongoose: estrutura dos dados, validações e **regras de negócio** |
| **View** | `src/views` | Páginas EJS; apenas exibem dados, sem regras de negócio |
| **Controller** | `src/controllers` | Recebe a requisição, aciona o Model e escolhe a View |
| **Routes** | `src/routes` | Ligam cada URL (método + caminho) a uma função do controller |
| **Middlewares** | `src/middlewares` | Verificam login e perfil **antes** do controller |

**Fluxo de uma requisição:**

```
Navegador ──HTTP──▶ Rota ──▶ Middleware (login/perfil) ──▶ Controller ──▶ Model ◀──▶ MongoDB
                                                              │
                                                              ▼
Navegador ◀──────────────── HTML ◀──────────────────────── View (EJS)
```

### Decisões arquiteturais

- **Permissões no middleware, regras de negócio no Model.** Permissões dependem de *quem* é o usuário e são verificadas antes do controller. Regras sobre o *estado dos dados* (ex.: pedido cancelado não pode ser aprovado) ficam no Model, para valerem em qualquer caminho que altere os dados: telas, rotas ou o script de dados de exemplo.
- **Herança com *discriminators*.** Cliente e Agente herdam de Usuario e ficam na mesma coleção `usuarios`; o campo `perfil` identifica o tipo. Assim o login é único para os dois perfis.
- **Empresa e Banco como atributo `tipo`.** Os dois têm exatamente os mesmos dados; a única diferença é a regra 7. Um atributo evita duas classes iguais.
- **Composição como subdocumento, associação como referência.** Endereço, vínculos empregatícios e avaliação financeira ficam *dentro* do documento a que pertencem. Pedido → cliente/automóvel, automóvel → proprietário e contrato → pedido/banco guardam apenas o *id* do outro documento.
- **Matrícula do automóvel:** aceita o RENAVAM (11 dígitos) ou o chassi (17 caracteres), por serem identificadores permanentes, ao contrário da placa.
- **Preservação do histórico:** cancelar um pedido muda o status, sem apagá-lo; automóveis e clientes com pedidos não podem ser excluídos.
- **Segurança:** senhas com hash (bcrypt); campos do formulário copiados um a um (evita *mass assignment*); dono dos registros sempre obtido da sessão; saída das páginas escapada pelo EJS (evita XSS); cookie de sessão `httpOnly`; logout por POST.

**Trade-offs:** a renderização no servidor é mais simples que uma API + front-end separado e atende ao protótipo, mas não serve diretamente a um aplicativo mobile. As sessões ficam na memória do servidor (veja [Limitações](#-limitações-e-pendências-conhecidas)).

### Diagramas UML

| Diagrama | Sprint 1 (inicial) | Sprint 2 | Sprint 3 (final) |
|---|:-:|:-:|:-:|
| Casos de uso | [ver](docs/uml/sprint1/casos-de-uso.png) | — | [ver](docs/uml/sprint3/casos-de-uso.png) |
| Classes | [ver](docs/uml/sprint1/classes.png) | [ver](docs/uml/sprint2/classes.png) | [ver](docs/uml/sprint3/classes.png) |
| Pacotes | [ver](docs/uml/sprint1/pacotes.png) | [ver](docs/uml/sprint2/pacotes.png) | [ver](docs/uml/sprint3/pacotes.png) |
| Componentes | — | [ver](docs/uml/sprint2/componentes.png) | [ver](docs/uml/sprint3/componentes.png) |
| Estados do pedido | — | — | [ver](docs/uml/sprint3/estados-pedido.png) |

| Diagrama de Classes (final) | Diagrama de Componentes (final) |
| :---: | :---: |
| <img src="docs/uml/sprint3/classes.png" alt="Diagrama de classes" width="380px"> | <img src="docs/uml/sprint3/componentes.png" alt="Diagrama de componentes" width="380px"> |
| **Diagrama de Casos de Uso (final)** | **Diagrama de Estados do Pedido** |
| <img src="docs/uml/sprint3/casos-de-uso.png" alt="Diagrama de casos de uso" width="380px"> | <img src="docs/uml/sprint3/estados-pedido.png" alt="Diagrama de estados do pedido" width="380px"> |

Os arquivos-fonte (`.puml`) estão junto das imagens e podem ser abertos com a extensão PlantUML do VS Code ou em [plantuml.com](https://www.plantuml.com/plantuml).

### Evolução dos modelos entre as sprints

**Sprint 1 → Sprint 2**
- `senhaHash` passou a se chamar `senha`: o hash é gerado automaticamente pelo model antes de salvar (`pre('save')`).
- Usuario ganhou `perfil` (forma como o Mongoose implementa a herança) e `createdAt`/`updatedAt`.
- Nota no Automovel: não pode ser excluído se possuir pedidos (decisão de manter Pedido → Automóvel como associação e preservar o histórico).
- Criado o diagrama de componentes. O diagrama de pacotes não mudou, o que confirmou a organização MVC planejada.

**Sprint 2 → Sprint 3**
- **Classes:** PedidoAluguel ganhou a associação com o agente responsável e os métodos `podeSerEditado()`, `podeSerCancelado()` e `colocarEmExecucao(agenteId)`; a data de criação passou a ser o `createdAt`; foram adicionadas notas sobre o contrato único por pedido e o bloqueio de exclusão de clientes com pedidos.
- **Casos de uso:** adicionados "Consultar clientes" (agente) e "Alterar situação do contrato" (banco), que surgiram na implementação.
- **Pacotes:** adicionado o pacote `utils` (tradução de mensagens de erro), usado pelos controllers.
- **Componentes:** detalhadas as coleções do MongoDB.
- **Novo diagrama de estados do pedido**, que documenta as transições de status verificadas pelo model.
- **Histórias de usuário:** escritas as 8 que faltavam e revisadas as existentes ([tabela de revisões](docs/uml/sprint3/historias-de-usuario.md#revisões-em-relação-à-sprint-1)).

---

## 🔧 Instalação e Execução

### Pré-requisitos

* **Node.js:** versão 18 ou superior (desenvolvido com a v24)
* **Gerenciador de pacotes:** npm (vem com o Node.js)
* **MongoDB:** um cluster no [MongoDB Atlas](https://www.mongodb.com/atlas) (gratuito) ou o MongoDB Community Server instalado localmente
* **Git**

---

### 🔑 Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env` na raiz do projeto e preencha os valores. O `.env` **não é versionado**.

| Variável | Descrição | Exemplo |
| :--- | :--- | :--- |
| `MONGODB_URI` | String de conexão do MongoDB, **com o nome do banco no final** | `mongodb+srv://usuario:senha@cluster0.xxxxx.mongodb.net/aluguel-carros` |
| `PORT` | Porta do servidor | `3000` |
| `SESSION_SECRET` | Texto aleatório longo usado para assinar o cookie de sessão | gerado com o comando abaixo |

Para gerar um `SESSION_SECRET` seguro:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> [!IMPORTANT]
> No MongoDB Atlas, libere o seu IP em **Security → Network Access**. Sem isso, a conexão falha com *"Could not connect to any servers"*.

---

### 📦 Instalação de Dependências

```bash
git clone https://github.com/VCTRPL/aluguel-carros.git
cd aluguel-carros
npm install
```

---

### 💾 Inicialização do Banco de Dados (MongoDB)

O MongoDB **não precisa de migrações**: as coleções são criadas automaticamente na primeira gravação, e os índices únicos (CPF, CNPJ, e-mail, placa, matrícula) são criados pelo Mongoose ao iniciar a aplicação.

Para popular o banco com **dados de exemplo**:

```bash
npm run seed
```

> [!WARNING]
> O `seed` **apaga** todos os usuários, automóveis, pedidos e contratos antes de recriar os dados.

Usuários criados (senha de todos: `123456`):

| Perfil | Nome | E-mail |
|---|---|---|
| Cliente | Ana Souza | `ana@email.com` |
| Cliente | Bruno Lima | `bruno@email.com` |
| Agente (Empresa) | Locadora Rápida | `locadora@email.com` |
| Agente (Banco) | Banco Confiança | `banco@email.com` |

O seed também cria 4 automóveis (de cliente, empresa e banco) e **5 pedidos, um em cada status**, sendo um deles com contrato de crédito.

---

### ⚡ Como Executar a Aplicação

```bash
npm start
```

Para desenvolvimento, com reinício automático a cada alteração:

```bash
npm run dev
```

🚀 *A aplicação estará disponível em **http://localhost:3000**.*

**Roteiro sugerido para testar o fluxo completo:**
1. Entre como **ana@email.com** → *Meus pedidos* → crie um pedido.
2. Saia e entre como **locadora@email.com** → *Análise de pedidos* → abra o pedido, veja a renda da cliente e **aprove**.
3. Entre como **banco@email.com** → abra um pedido aprovado por você e **conceda o crédito**.
4. Volte como **ana@email.com** e veja o status, a avaliação e o contrato.

---

## 🚀 Deploy

O projeto não foi publicado em produção; ele é executado localmente. Para publicar, por exemplo no **Render** ou no **Railway**:

1. Crie um serviço web apontando para este repositório.
2. Comando de build: `npm install`. Comando de início: `npm start`.
3. Configure as variáveis `MONGODB_URI`, `SESSION_SECRET` e `PORT` no painel do provedor.
4. No MongoDB Atlas, libere o acesso do IP do provedor.

---

## 📂 Estrutura de Pastas

```
.
├── .env.example                 # 🧩 Exemplo das variáveis necessárias (sem valores sensíveis)
├── .gitignore                   # 🧹 Ignora node_modules, .env e out/
├── README.md                    # 📘 Documentação principal
├── package.json                 # 📦 Dependências e scripts (start, dev, seed)
├── seed.js                      # 🌱 Popula o banco com dados de exemplo
│
├── /docs
│   ├── logo.svg                 # 🖼️ Logo do projeto
│   └── /uml
│       ├── /sprint1             # 📐 Modelo inicial + histórias de usuário iniciais
│       ├── /sprint2             # 📐 Diagramas revisados + componentes
│       └── /sprint3             # 📐 Diagramas finais + histórias de usuário finais
│
└── /src
    ├── app.js                   # 🚀 Configuração do Express e registro das rotas
    ├── /config
    │   └── db.js                # 🔌 Conexão com o MongoDB
    ├── /models                  # 🧬 Usuario, Cliente, Agente, Automovel, PedidoAluguel, ContratoCredito
    ├── /controllers             # 🎮 Um controller por recurso
    ├── /routes                  # 🗺️ Um arquivo de rotas por recurso
    ├── /middlewares
    │   └── auth.js              # 🛡️ Autenticação e autorização por perfil
    ├── /utils
    │   └── traduzirErro.js      # 🛠️ Mensagens de erro legíveis
    └── /views                   # 🖼️ Páginas EJS
        ├── /partials            # 🧱 Cabeçalho e rodapé compartilhados
        ├── /auth                # 🔐 Login
        ├── /clientes  /agentes  /automoveis
        ├── /pedidos             # 📋 Pedidos do cliente
        ├── /avaliacoes          # 📊 Fila de análise do agente
        └── /contratos           # 💰 Contratos do banco
```

---

## 🎥 Demonstração

### 🌐 Aplicação Web

| Tela | Captura de Tela |
| :---: | :---: |
| **Login** | **Meus pedidos (cliente)** |
| <img src="img/login.png" alt="Tela de login" width="380px"> | <img src="img/meus-pedidos.png" alt="Lista de pedidos do cliente" width="380px"> |
| **Análise de pedidos (agente)** | **Detalhe do pedido com avaliação e contrato** |
| <img src="img/analise.png" alt="Fila de análise do agente" width="380px"> | <img src="img/pedido.png" alt="Detalhe do pedido" width="380px"> |
| **Cadastro de cliente** | **Automóveis** |
| <img src="img/cadastro-cliente.png" alt="Cadastro de cliente" width="380px"> | <img src="img/automoveis.png" alt="Lista de automóveis" width="380px"> |

### 💻 Exemplo de Saída no Terminal

```bash
npm run seed
```

**Saída esperada:**
```text
Limpando coleções...
Criando usuários...
Criando automóveis...
Criando pedidos...

Banco populado! Usuários de teste (senha de todos: 123456):
┌─────────┬────────────────────┬───────────────────┬──────────────────────┐
│ (index) │ perfil             │ nome              │ email                │
├─────────┼────────────────────┼───────────────────┼──────────────────────┤
│ 0       │ 'Cliente'          │ 'Ana Souza'       │ 'ana@email.com'      │
│ 1       │ 'Cliente'          │ 'Bruno Lima'      │ 'bruno@email.com'    │
│ 2       │ 'Agente (EMPRESA)' │ 'Locadora Rápida' │ 'locadora@email.com' │
│ 3       │ 'Agente (BANCO)'   │ 'Banco Confiança' │ 'banco@email.com'    │
└─────────┴────────────────────┴───────────────────┴──────────────────────┘
```

---

## 🧪 Testes

O projeto **não possui testes automatizados**. As funcionalidades foram verificadas com testes manuais, seguindo os critérios de aceitação das [histórias de usuário](docs/uml/sprint3/historias-de-usuario.md). Exemplos de casos testados:

| Caso | Resultado esperado |
|---|---|
| Cadastrar cliente com 4 vínculos de emprego | Recusado: "no máximo 3 vínculos" (regra 6) |
| Cadastrar CPF ou CNPJ repetido | Recusado com mensagem de duplicidade |
| Acessar qualquer página sem login | Redirecionado para o login (regra 1) |
| Cliente abrir o pedido de outro cliente pela URL | "Pedido não encontrado" (regra 2) |
| Avaliar um pedido cancelado, alterando o formulário pelo navegador | "Um pedido cancelado não pode ser avaliado" (regra 3) |
| Cliente acessar `/avaliacoes` | "Acesso negado para o seu perfil" (regra 4) |
| Empresa conceder crédito, enviando o formulário pelo console | "Apenas agentes do tipo banco podem conceder contrato de crédito" (regra 7) |
| Excluir automóvel com pedidos | Bloqueado para preservar o histórico |
| Data de término anterior à de início | Recusado com mensagem de erro |

---

## ⚠️ Limitações e Pendências Conhecidas

- As sessões ficam na memória do servidor: reiniciar o servidor desloga todos os usuários. Uma melhoria seria guardá-las no MongoDB (`connect-mongo`).
- Não há verificação de conflito de datas: o mesmo automóvel pode receber pedidos para períodos sobrepostos.
- CPF e CNPJ são validados apenas pela quantidade de dígitos, sem o cálculo dos dígitos verificadores.
- Um agente que já avaliou pedidos pode excluir a conta; a avaliação continua registrada, mas sem o nome do agente.
- Não há painel administrativo (opcional no enunciado).
- Não há testes automatizados.
- O estilo das páginas é carregado de uma CDN, então exige internet (assim como o MongoDB Atlas).

---

## 🔗 Documentações utilizadas

* 📖 **Runtime:** [Documentação do **Node.js**](https://nodejs.org/docs/latest/api/)
* 📖 **Framework web:** [Guia do **Express**](https://expressjs.com/pt-br/guide/routing.html)
* 📖 **ODM:** [Documentação do **Mongoose**](https://mongoosejs.com/docs/guide.html) (schemas, validação, middleware, discriminators e populate)
* 📖 **Banco de dados:** [Documentação do **MongoDB Atlas**](https://www.mongodb.com/docs/atlas/)
* 📖 **Templates:** [Documentação do **EJS**](https://ejs.co/#docs)
* 📖 **Estilo:** [Documentação do **Pico CSS**](https://picocss.com/docs)
* 📖 **Diagramas:** [Guia de referência do **PlantUML**](https://plantuml.com/pt/)

---

## 👥 Autores

| 👤 Nome | :octocat: GitHub |
|---------|-----------------|
| Victor Reis Silva de Paula | <div align="center"><a href="https://github.com/VCTRPL"><img src="https://joaopauloaramuni.github.io/image/github6.png" width="50px" height="50px"></a></div> |

---

## 🤝 Contribuição

1. Faça um `fork` do projeto.
2. Crie uma branch para sua feature (`git checkout -b feature/minha-feature`).
3. Faça commit das mudanças (`git commit -m 'feat: adiciona funcionalidade X'`), seguindo [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/).
4. Envie a branch (`git push origin feature/minha-feature`).
5. Abra um **Pull Request**.

---

## 🙏 Agradecimentos

* [**Prof. Dr. João Paulo Aramuni**](https://github.com/joaopauloaramuni), pelo enunciado, pelo template de README e pelos ensinamentos sobre arquitetura e modelagem de software.

---

## 📄 Licença

Este projeto é distribuído sob a **[Licença MIT](LICENSE)**.

---
