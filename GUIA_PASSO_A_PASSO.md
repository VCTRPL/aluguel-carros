# Guia passo a passo: Sistema de Aluguel de Automóveis

> Este guia é para **você estudar e executar**. Ele explica o *porquê* de cada decisão,
> para que você consiga defender o trabalho na apresentação. Os blocos de código
> PlantUML da Sprint 1 são um **ponto de partida**: leia, entenda, adapte com suas palavras.

---

## 0. Visão geral e cronograma

| Quando | O que fazer | Resultado |
|---|---|---|
| **Hoje (noite)** | Preparar o ambiente + **Sprint 1** (modelagem) | Repositório no GitHub com os 4 diagramas e as histórias de usuário, tag `sprint-1` |
| **Amanhã (manhã)** | **Sprint 2**: revisar diagramas, diagrama de componentes, estrutura MVC, CRUD de clientes no MongoDB | Tag `sprint-2` |
| **Amanhã (tarde)** | **Sprint 3**: login/perfis, pedidos, avaliação, automóveis, agentes, contrato | Protótipo funcionando |
| **Amanhã (noite)** | Diagramas finais, README, dados de exemplo, ensaio da apresentação | Tag `sprint-3`, entrega até 23:59 |

### Por que isso é dividido em sprints?
O professor quer ver **evolução**: o modelo inicial (Sprint 1) é a sua primeira ideia do
sistema; ao implementar, você descobre problemas e **revisa** os diagramas. Por isso:

- Guarde cada versão dos diagramas em uma pasta própria: `docs/uml/sprint1`, `docs/uml/sprint2`, `docs/uml/sprint3`.
- Faça uma **tag do Git** ao final de cada sprint (`git tag sprint-1`). Isso é a "evidência de evolução" pedida no item 7.
- Anote no README **o que mudou e por quê** entre as versões. Essa é a parte da apresentação "comparar o modelo inicial com a solução final".

---

## 1. Tecnologias (e o que cada uma faz)

O enunciado aceita Java ou Node.js. Recomendo **Node.js**: você já tem instalado (v24), é rápido
de configurar e o MongoDB conversa nativamente com JavaScript (os documentos são JSON).

| Tecnologia | Papel no projeto |
|---|---|
| **Node.js** | Ambiente que executa JavaScript no servidor. |
| **Express** | Framework web: recebe requisições HTTP (`GET /clientes`) e decide qual código roda. |
| **MongoDB** | Banco de dados **NoSQL orientado a documentos**: guarda registros como objetos JSON em *coleções* (em vez de tabelas). |
| **Mongoose** | Biblioteca que define **schemas** (estrutura + validações) para os documentos do MongoDB. É a camada **Model**. |
| **EJS** | Motor de templates: HTML com `<%= variavel %>`. É a camada **View**. |
| **express-session** | Mantém o usuário logado entre requisições (sessão). |
| **bcrypt** | Gera o *hash* da senha (nunca se guarda senha em texto puro). |
| **method-override** | Formulários HTML só enviam GET/POST; isso permite usar PUT e DELETE (mais correto para editar/excluir). |
| **dotenv** | Lê configurações (endereço do banco, segredo da sessão) do arquivo `.env`. |
| **nodemon** | Reinicia o servidor sozinho quando você salva um arquivo (só para desenvolvimento). |
| **PlantUML** | Escreve diagramas UML como texto. Vantagem: fica versionado no Git e dá para ver o *diff* entre sprints. |
| **Git + GitHub** | Versionamento e entrega. |

### O que é MVC (vai cair na apresentação)

MVC separa o sistema em três responsabilidades:

- **Model**: os dados e as **regras de negócio** (ex.: "cliente tem no máximo 3 empregos", "pedido cancelado não pode ser aprovado"). Fala com o banco.
- **View**: o que o usuário vê (as páginas HTML/EJS). Não tem regra de negócio.
- **Controller**: o intermediário. Recebe a requisição, chama o Model, escolhe a View e entrega os dados para ela.

Fluxo de uma requisição no nosso sistema:

```
Navegador ──GET /clientes──▶ Rota (routes/clienteRoutes.js)
                               │  middleware: está logado? tem o perfil certo?
                               ▼
                           Controller (clienteController.listar)
                               │  Cliente.find()
                               ▼
                           Model (Mongoose) ◀──▶ MongoDB
                               │  devolve a lista
                               ▼
                           View (views/clientes/index.ejs) ──HTML──▶ Navegador
```

Frase para a apresentação: *"As regras de negócio ficam no Model, para valerem
independentemente de qual tela ou rota chamar a operação."*

---

## 2. Preparar o ambiente (fazer hoje, ~30 min)

1. **MongoDB**: não encontrei o MongoDB instalado no seu computador. Escolha uma opção:
   - **Local (recomendado para a apresentação, não depende de internet):** instale o
     *MongoDB Community Server* (instalador `.msi`, marque "Install as a Service") e o
     *MongoDB Compass* (interface gráfica para ver os dados).
   - **Nuvem:** MongoDB Atlas, cluster gratuito M0. Você recebe uma *connection string*.
2. **VS Code + extensão "PlantUML"** (de jebbs). Com ela, `Alt+D` mostra o diagrama.
   Alternativa sem instalar nada: colar o código em https://www.plantuml.com/plantuml.
3. **GitHub**: crie um repositório vazio, por exemplo `aluguel-carros`.
4. Na pasta do projeto:

```powershell
git init
```

```powershell
git branch -M main
```

```powershell
git remote add origin https://github.com/SEU_USUARIO/aluguel-carros.git
```

5. Crie a estrutura de pastas da documentação:

```
docs/
  uml/
    sprint1/
    sprint2/
    sprint3/
  historias-de-usuario.md
README.md
```

---

## 3. SPRINT 1: Modelagem (hoje)

Entregáveis: **Casos de Uso**, **Histórias de Usuário**, **Diagrama de Classes**, **Diagrama de Pacotes**.

### 3.1 Primeiro: entender o domínio (10 min, papel e caneta)

Leia o enunciado e sublinhe:
- **Substantivos** → candidatos a classes: cliente, automóvel, agente, empresa, banco, pedido, avaliação, contrato, emprego/rendimento.
- **Verbos** → candidatos a casos de uso: cadastrar, consultar, editar, cancelar, avaliar, conceder crédito.
- **Regras** ("no máximo três", "apenas agentes", "deve ser banco") → viram multiplicidades, restrições e validações.

Esse é exatamente o raciocínio que você vai contar na apresentação.

### 3.2 Diagrama de Casos de Uso

**O que é:** mostra *quem* (atores) faz *o quê* (casos de uso) no sistema, sem detalhar como.

**Conceitos:**
- **Ator**: papel externo que interage com o sistema (Cliente, Agente). É um *papel*, não uma pessoa.
- **Generalização de atores**: "Agente Banco" é um Agente com algo a mais (pode conceder crédito).
- **`<<include>>`**: o caso de uso *sempre* executa outro. **`<<extend>>`**: *opcionalmente* executa outro.
- **Erro comum:** ligar "Fazer login" com `<<include>>` em tudo. Login é **pré-condição**, não parte do caso de uso. Mantenha-o como caso de uso separado.

Arquivo `docs/uml/sprint1/casos-de-uso.puml`:

```plantuml
@startuml casos-de-uso
left to right direction
skinparam packageStyle rectangle

actor "Usuário" as Usuario
actor "Cliente" as Cliente
actor "Agente\n(Empresa ou Banco)" as Agente
actor "Agente Banco" as Banco

Usuario <|-- Cliente
Usuario <|-- Agente
Agente <|-- Banco

rectangle "Sistema de Aluguel de Automóveis" {
  usecase "UC01 Fazer login" as UC01
  usecase "UC02 Cadastrar-se como cliente" as UC02
  usecase "UC03 Cadastrar-se como agente" as UC03
  usecase "UC04 Manter dados do cliente" as UC04
  usecase "UC05 Manter vínculos de\nemprego/rendimento (até 3)" as UC05
  usecase "UC06 Manter automóveis" as UC06
  usecase "UC07 Criar pedido de aluguel" as UC07
  usecase "UC08 Consultar pedidos e status" as UC08
  usecase "UC09 Editar pedido" as UC09
  usecase "UC10 Cancelar pedido" as UC10
  usecase "UC11 Consultar pedidos pendentes" as UC11
  usecase "UC12 Avaliar pedido financeiramente" as UC12
  usecase "UC13 Colocar contrato em execução" as UC13
  usecase "UC14 Conceder contrato de crédito" as UC14
}

Usuario --> UC01
Usuario --> UC06
Cliente --> UC02
Cliente --> UC04
Cliente --> UC07
Cliente --> UC08
Cliente --> UC09
Cliente --> UC10
Agente --> UC03
Agente --> UC11
Agente --> UC12
Agente --> UC13
Banco --> UC14

UC04 <.. UC05 : <<extend>>
UC12 <.. UC14 : <<extend>>
@enduml
```

**Decisões que você precisa saber explicar:**
- Por que "Usuário" genérico? Porque login e cadastro de automóveis valem para os dois perfis.
- Por que UC14 *estende* UC12? Ao aprovar, um banco *pode* (opcionalmente) conceder crédito.
- Quem coloca o contrato em execução? **Eu escolhi o agente** (depois de aprovar). Se preferir que seja o cliente confirmando, mude, mas mantenha coerente no código.

### 3.3 Histórias de Usuário

**O que é:** a mesma funcionalidade do ponto de vista de quem usa, em linguagem natural.

**Formato:**
> **HU-XX** Como **[perfil]**, quero **[ação]**, para **[benefício]**.
> **Critérios de aceitação:** condições verificáveis que dizem quando a história está pronta.

Cada história deve se ligar a um caso de uso (escreva o UC correspondente: isso mostra coerência entre artefatos).

**Exemplos prontos (use como modelo):**

> **HU-01: Cadastro de cliente** (UC02)
> Como **cliente**, quero me cadastrar informando nome, CPF, RG, endereço e profissão, para poder solicitar aluguéis.
> **Critérios de aceitação:**
> - CPF e e-mail não podem estar repetidos no sistema.
> - Todos os campos obrigatórios devem ser validados antes de salvar.
> - A senha é armazenada criptografada.

> **HU-05: Vínculos de rendimento** (UC05)
> Como **cliente**, quero registrar minhas entidades empregadoras e rendimentos, para que o agente avalie minha capacidade financeira.
> **Critérios de aceitação:**
> - É possível registrar no máximo **3** vínculos; o 4º é recusado com mensagem de erro.
> - Rendimento deve ser um valor positivo.

> **HU-10: Avaliar pedido** (UC12)
> Como **agente**, quero registrar um parecer (aprovado/reprovado) com justificativa em um pedido pendente, para concluir a análise financeira.
> **Critérios de aceitação:**
> - Somente usuários com perfil agente acessam esta funcionalidade.
> - A avaliação registra o agente, a data, o parecer e a observação.
> - O status do pedido muda para *Aprovado* ou *Reprovado*.
> - Pedidos *Cancelados* não podem ser avaliados.

**Sua vez (exercício):** escreva as demais no mesmo formato em `docs/historias-de-usuario.md`:

| ID | Perfil | Tema | UC |
|---|---|---|---|
| HU-02 | Cliente | Fazer login | UC01 |
| HU-03 | Cliente | Consultar/editar meus dados | UC04 |
| HU-04 | Cliente | Excluir minha conta | UC04 |
| HU-06 | Cliente | Criar pedido (escolher carro e período) | UC07 |
| HU-07 | Cliente | Ver meus pedidos e o status | UC08 |
| HU-08 | Cliente | Editar pedido (só enquanto *Em análise*) | UC09 |
| HU-09 | Cliente | Cancelar pedido | UC10 |
| HU-11 | Agente | Cadastrar-se informando nome, CNPJ, endereço e tipo | UC03 |
| HU-12 | Agente | Listar pedidos pendentes | UC11 |
| HU-13 | Agente | Colocar pedido aprovado em execução | UC13 |
| HU-14 | Agente banco | Conceder contrato de crédito | UC14 |
| HU-15 | Usuário | Cadastrar/editar/excluir automóveis com proprietário | UC06 |

Dica: em cada critério de aceitação, pense "como o professor testaria isso na demonstração?".

### 3.4 Diagrama de Classes

**O que é:** a estrutura estática do sistema: classes, atributos, métodos e relacionamentos.
É o diagrama mais importante, porque vira diretamente os **Models** no código.

**Conceitos que aparecem aqui:**
- **Herança** (`<|--`): Cliente e Agente *são* Usuários (todos têm login, nome, endereço).
- **Composição** (`*--`): a parte não existe sem o todo. Um emprego/rendimento só existe dentro de um cliente.
- **Associação** (`-->`): uma classe conhece a outra (pedido → automóvel).
- **Multiplicidade**: `0..3`, `1`, `0..*`. É aqui que a regra "no máximo 3 vínculos" aparece no modelo.
- **Enumeração**: conjunto fixo de valores (status, tipo de agente).
- **Restrição** `{ }`: regra escrita no diagrama, por exemplo `{tipo = BANCO}`.

**Decisões de modelagem (estude, são as perguntas prováveis do professor):**
1. **Usuario abstrato** com Cliente e Agente como filhos: resolve "acesso exige cadastro" e "cada usuário tem um perfil".
2. **Empresa e Banco não são classes separadas**: são um `Agente` com `tipo` EMPRESA ou BANCO. Menos classes, e a regra "contrato só por banco" vira uma checagem do `tipo`.
3. **Proprietário do automóvel**: o proprietário pode ser cliente, empresa ou banco. Como os três são `Usuario`, basta associar `Automovel → Usuario`. Simples e atende à regra.
4. **AvaliacaoFinanceira dentro do Pedido** (composição 0..1): no MongoDB isso vira um *subdocumento* embutido.
5. **ContratoCredito separado** (0..1 por pedido) e ligado a um Agente com restrição `{tipo = BANCO}`.

Arquivo `docs/uml/sprint1/classes.puml`:

```plantuml
@startuml classes
skinparam classAttributeIconSize 0
hide empty members

abstract class Usuario {
  - nome: String
  - email: String
  - senhaHash: String
  - endereco: Endereco
  + autenticar(senha: String): Boolean
}

class Endereco {
  - logradouro: String
  - numero: String
  - bairro: String
  - cidade: String
  - uf: String
  - cep: String
}

class Cliente {
  - cpf: String
  - rg: String
  - profissao: String
  + adicionarEmprego(e: EmpregoRendimento): void
  + rendaTotal(): Number
}

class EmpregoRendimento {
  - entidadeEmpregadora: String
  - rendimento: Number
}

class Agente {
  - cnpj: String
  - tipo: TipoAgente
  + ehBanco(): Boolean
}

enum TipoAgente {
  EMPRESA
  BANCO
}

class Automovel {
  - matricula: String
  - placa: String
  - marca: String
  - modelo: String
  - ano: Integer
}

class PedidoAluguel {
  - dataCriacao: Date
  - dataInicio: Date
  - dataFim: Date
  - status: StatusPedido
  + cancelar(): void
  + registrarAvaliacao(a: AvaliacaoFinanceira): void
  + colocarEmExecucao(): void
}

enum StatusPedido {
  EM_ANALISE
  APROVADO
  REPROVADO
  CANCELADO
  CONTRATO_EM_EXECUCAO
}

class AvaliacaoFinanceira {
  - dataAnalise: Date
  - parecer: Parecer
  - observacao: String
}

enum Parecer {
  APROVADO
  REPROVADO
}

class ContratoCredito {
  - valorFinanciado: Number
  - prazoMeses: Integer
  - taxaJurosMensal: Number
  - situacao: SituacaoCredito
}

enum SituacaoCredito {
  ATIVO
  QUITADO
  CANCELADO
}

Usuario <|-- Cliente
Usuario <|-- Agente
Usuario *-- "1" Endereco
Agente ..> TipoAgente

Cliente "1" *-- "0..3" EmpregoRendimento : possui >
Cliente "1" -- "0..*" PedidoAluguel : solicita >
PedidoAluguel "0..*" --> "1" Automovel : refere-se a >
PedidoAluguel "0..*" --> "0..1" Agente : responsável >
PedidoAluguel "1" *-- "0..1" AvaliacaoFinanceira
AvaliacaoFinanceira "0..*" --> "1" Agente : realizada por >
PedidoAluguel "1" -- "0..1" ContratoCredito
ContratoCredito "0..*" --> "1" Agente : concedido por\n{tipo = BANCO} >
Automovel "0..*" --> "1" Usuario : proprietário >

note right of PedidoAluguel
  Regra: pedido CANCELADO não pode
  ser aprovado nem ir para execução.
end note
@enduml
```

**Bônus (opcional, mas ajuda muito na apresentação): diagrama de estados do pedido.**
Mostra visualmente a regra de negócio dos status. Arquivo `docs/uml/sprint1/estados-pedido.puml`:

```plantuml
@startuml estados-pedido
[*] --> EM_ANALISE : cliente cria
EM_ANALISE --> APROVADO : agente aprova
EM_ANALISE --> REPROVADO : agente reprova
EM_ANALISE --> CANCELADO : cliente cancela
APROVADO --> CANCELADO : cliente cancela
APROVADO --> CONTRATO_EM_EXECUCAO : agente confirma
REPROVADO --> [*]
CANCELADO --> [*]
CONTRATO_EM_EXECUCAO --> [*]
@enduml
```

Repare: não existe seta saindo de CANCELADO para APROVADO ou execução. **Isso é a regra de negócio desenhada.**

### 3.5 Diagrama de Pacotes

**O que é:** a visão lógica de como o código será organizado em grupos (pacotes) e quem depende de quem.
Como o trabalho exige MVC, os pacotes refletem as camadas.

**Regra importante:** as dependências apontam **num só sentido** (de cima para baixo).
O Model não conhece a View nem o Controller. Isso é o que garante que o MVC está sendo respeitado.

Arquivo `docs/uml/sprint1/pacotes.puml`:

```plantuml
@startuml pacotes
package "Apresentação" {
  package views {
    [clientes]
    [pedidos]
    [avaliacoes]
    [automoveis]
    [auth]
  }
}

package "Controle" {
  package routes {
    [rotas por recurso]
  }
  package middlewares {
    [autenticacao]
    [autorizacaoPorPerfil]
  }
  package controllers {
    [controllers por recurso]
  }
}

package "Modelo" {
  package models {
    [Usuario]
    [Cliente]
    [Agente]
    [Automovel]
    [PedidoAluguel]
    [ContratoCredito]
  }
}

package "Infraestrutura" {
  package config {
    [conexaoMongoDB]
  }
}

routes ..> middlewares
routes ..> controllers
controllers ..> models
controllers ..> views
models ..> config
@enduml
```

### 3.6 Fechar a Sprint 1

1. Gere as imagens PNG/SVG dos diagramas (na extensão do VS Code: clique direito → *Export Current Diagram*) e salve junto dos `.puml` em `docs/uml/sprint1/`. O professor pode não ter PlantUML.
2. Crie um `README.md` inicial (use o template do professor) com: descrição, tecnologias previstas e links para os diagramas.
3. Commit, tag e push:

```powershell
git add .
```

```powershell
git commit -m "Sprint 1: casos de uso, historias de usuario, diagramas de classes e pacotes"
```

```powershell
git tag sprint-1
```

```powershell
git push -u origin main --tags
```

### 3.7 Teste a si mesmo antes de dormir

Se conseguir responder em voz alta, você domina a Sprint 1:
- Qual a diferença entre `<<include>>` e `<<extend>>`? Dê um exemplo do seu diagrama.
- Por que Empresa e Banco não são classes separadas?
- Onde aparece a regra "no máximo 3 vínculos" no modelo? (Resposta: multiplicidade `0..3`.)
- Qual a diferença entre composição e associação? Por que Avaliação é composição?
- Por que o pacote `models` não depende de `controllers`?

---

## 4. SPRINT 2: Revisão + primeiro incremento (amanhã de manhã)

Amanhã eu explico o código linha a linha. Aqui está o roteiro para você já saber o que vem.

1. **Copiar** `docs/uml/sprint1` para `docs/uml/sprint2` e revisar. Ao implementar, você vai
   perceber detalhes (por exemplo: o `Usuario` precisa de `perfil` para o Mongoose saber se é cliente ou agente).
   Anote cada mudança em uma seção "Evolução dos modelos" do README.
2. **Diagrama de Componentes** (novo): mostra as peças *físicas/executáveis* e como se conectam:
   Navegador → Aplicação Express (Rotas, Controllers, Views EJS, Models Mongoose) → MongoDB.
   Diferença para o de pacotes: pacotes = organização lógica do código; componentes = partes que rodam e suas interfaces.
3. **Criar o projeto Node:**
   - `npm init -y`
   - `npm install express mongoose ejs express-session bcrypt method-override dotenv`
   - `npm install -D nodemon`
4. **Estrutura MVC:**

```
src/
  app.js                 ← configura o Express e liga tudo
  config/db.js           ← conecta no MongoDB
  models/                ← schemas Mongoose + regras de negócio
  controllers/           ← funções que tratam as requisições
  routes/                ← mapeia URL → controller
  middlewares/           ← autenticação e perfil
  views/                 ← páginas EJS (layouts, partials, clientes/...)
public/css/
docs/uml/
seed.js                  ← popula o banco com dados de exemplo
.env.example
```

5. **CRUD de clientes** (o item obrigatório da Sprint 2). Para cada operação, as 4 camadas:

| Operação | Rota | Controller | View |
|---|---|---|---|
| Listar | `GET /clientes` | `listar` | `clientes/index.ejs` |
| Formulário novo | `GET /clientes/novo` | `formNovo` | `clientes/form.ejs` |
| Criar | `POST /clientes` | `criar` | redireciona |
| Detalhar | `GET /clientes/:id` | `detalhar` | `clientes/show.ejs` |
| Formulário editar | `GET /clientes/:id/editar` | `formEditar` | `clientes/form.ejs` |
| Atualizar | `PUT /clientes/:id` | `atualizar` | redireciona |
| Excluir | `DELETE /clientes/:id` | `excluir` | redireciona |

   Prévia de como uma regra de negócio fica no Model (Mongoose):

```js
// src/models/Cliente.js (prévia)
const empregoSchema = new mongoose.Schema({
  entidadeEmpregadora: { type: String, required: true },
  rendimento: { type: Number, required: true, min: 0 },
});

const clienteSchema = new mongoose.Schema({
  cpf: { type: String, required: true, unique: true },
  rg: { type: String, required: true },
  profissao: String,
  empregos: {
    type: [empregoSchema],
    // a multiplicidade 0..3 do diagrama de classes vira esta validação:
    validate: [arr => arr.length <= 3, 'Máximo de 3 vínculos empregatícios'],
  },
});
```

   Veja a ligação direta: **multiplicidade `0..3` no diagrama → `validate` no código**. É isso que o professor chama de "coerência entre UML e implementação".

6. Commit + `git tag sprint-2`.

---

## 5. SPRINT 3: Protótipo funcional (amanhã à tarde)

Ordem sugerida (do mais obrigatório para o "esperado no final"):

1. **Login e perfis**: `Usuario` com *discriminators* do Mongoose (`Cliente` e `Agente` na mesma coleção `usuarios`, diferenciados por `perfil`). Middlewares `exigirLogin` e `exigirPerfil('AGENTE')`.
2. **Pedidos (cliente)**: criar, listar os *próprios*, editar (só em análise), cancelar. Regra: sempre filtrar por `cliente: req.session.usuarioId`, para um cliente nunca ver o pedido de outro.
3. **Avaliação (agente)**: listar pedidos `EM_ANALISE`, registrar avaliação, mudar status. Regra no Model: se `status === 'CANCELADO'`, lançar erro.
4. **Colocar em execução**: só a partir de `APROVADO`.
5. **Automóveis**: CRUD com proprietário (`refPath` do Mongoose apontando para um `Usuario`).
6. **Agentes**: cadastro com nome, CNPJ, endereço, tipo.
7. **Contrato de crédito**: criado só se o agente logado for `BANCO` e o pedido estiver aprovado.
8. **seed.js**: cria 2 clientes, 1 empresa, 1 banco, 3 carros e alguns pedidos, para a demonstração.
9. **Diagramas finais** em `docs/uml/sprint3` (iguais ao código!) + seção de evolução no README.
10. **README** final: instalação, execução, tecnologias, usuários de teste, funcionalidades feitas, pendências conhecidas, status adicionais (se criar).
11. `git tag sprint-3` e push.

---

## 6. Roteiro da apresentação (para ir montando)

1. Problema e perfis (Cliente, Agente Empresa, Agente Banco).
2. Modelo inicial (Sprint 1) → modelo final (Sprint 3): o que mudou e por quê.
3. Demonstração: cliente se cadastra → cria pedido → agente avalia → status muda → banco concede crédito.
4. Mostrar uma regra no diagrama e a mesma regra no código (ex.: `0..3` ↔ `validate`; diagrama de estados ↔ método `cancelar()`).
5. Limitações e decisões técnicas.
