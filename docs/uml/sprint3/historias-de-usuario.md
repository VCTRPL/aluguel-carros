# Histórias de Usuário (versão final — Sprint 3)

Formato: **Como** [perfil], **quero** [ação], **para** [benefício].
Cada história indica o caso de uso correspondente (UC) e as regras de negócio do enunciado (item 5) que ela atende.

---

## Perfil: Usuário (cliente ou agente)

### HU-02: Fazer login (UC01)
Como **usuário cadastrado**, quero entrar no sistema com e-mail e senha,
para acessar as funcionalidades do meu perfil.

**Critérios de aceitação:**
- Somente usuários cadastrados acessam o sistema; quem não está logado é redirecionado para o login. (regra 1)
- E-mail ou senha incorretos exibem a mensagem genérica "E-mail ou senha inválidos", sem revelar qual dos dois está errado.
- Após o login, o menu exibe apenas as opções do perfil do usuário (cliente ou agente).
- O usuário pode sair do sistema (logout) a qualquer momento.

### HU-15: Manter automóveis (UC06)
Como **usuário**, quero cadastrar, editar e excluir os meus automóveis,
para disponibilizá-los nos pedidos de aluguel.

**Critérios de aceitação:**
- O automóvel registra marca, modelo, ano, placa, matrícula (RENAVAM ou chassi) e proprietário.
- O proprietário é o usuário logado, que pode ser cliente, empresa ou banco. (regra 8)
- Placa e matrícula não podem se repetir; a placa aceita os formatos antigo e Mercosul.
- Apenas o proprietário pode editar ou excluir o automóvel.
- Um automóvel que possui pedidos não pode ser excluído, para preservar o histórico.

---

## Perfil: Cliente

### HU-01: Cadastro de cliente (UC02)
Como **cliente**, quero me cadastrar informando nome, CPF, RG, endereço e profissão,
para poder solicitar aluguéis.

**Critérios de aceitação:**
- CPF e e-mail não podem estar repetidos.
- O CPF deve ter 11 dígitos numéricos.
- Campos obrigatórios são validados antes de salvar.
- A senha é armazenada criptografada (hash).

### HU-03: Consultar e editar meus dados (UC04)
Como **cliente**, quero consultar e atualizar meus dados cadastrais,
para mantê-los corretos para a análise dos meus pedidos.

**Critérios de aceitação:**
- O cliente só acessa e altera os próprios dados.
- Ao editar, a senha em branco mantém a senha atual.
- As mesmas validações do cadastro se aplicam à edição.

### HU-04: Excluir minha conta (UC04)
Como **cliente**, quero excluir meu cadastro,
para deixar de usar o sistema.

**Critérios de aceitação:**
- O cliente só pode excluir a própria conta.
- A exclusão pede confirmação.
- Um cliente que possui pedidos não pode excluir a conta, para preservar o histórico.
- Após a exclusão, a sessão é encerrada.

### HU-05: Vínculos de rendimento (UC05)
Como **cliente**, quero registrar minhas entidades empregadoras e rendimentos,
para que o agente avalie minha capacidade financeira.

**Critérios de aceitação:**
- No máximo 3 vínculos; o 4º é recusado com mensagem de erro. (regra 6)
- O rendimento não pode ser negativo.
- A renda total é calculada pela soma dos rendimentos.

### HU-06: Criar pedido de aluguel (UC07)
Como **cliente**, quero criar um pedido escolhendo o automóvel e o período de aluguel,
para solicitar o aluguel do carro que preciso.

**Critérios de aceitação:**
- Somente clientes logados podem criar pedidos. (regra 1)
- O pedido fica associado automaticamente ao cliente logado. (regra 2)
- A data de término deve ser posterior à data de início.
- A data de criação é registrada automaticamente.
- O pedido é criado com status "Em análise".

### HU-07: Consultar meus pedidos e status (UC08)
Como **cliente**, quero ver meus pedidos e o status de cada um,
para acompanhar o andamento das minhas solicitações de aluguel.

**Critérios de aceitação:**
- O cliente não pode acessar pedidos de outros clientes. (regra 2)
- A lista mostra o automóvel, o período, a data de criação e o status.
- O status pode ser: Em análise, Aprovado, Reprovado, Cancelado ou Contrato em execução.
- No detalhe do pedido, o cliente vê a avaliação financeira (agente, data, parecer e justificativa) e o contrato de crédito, quando existirem.

### HU-08: Editar pedido (UC09)
Como **cliente**, quero alterar o automóvel ou o período de um pedido,
para corrigir a solicitação antes da análise.

**Critérios de aceitação:**
- O cliente só edita os próprios pedidos. (regra 2)
- Só é possível editar pedidos com status "Em análise".
- As mesmas validações de datas da criação se aplicam.

### HU-09: Cancelar pedido (UC10)
Como **cliente**, quero cancelar um pedido que fiz,
para desistir do aluguel caso eu mude de planos.

**Critérios de aceitação:**
- O cliente só pode cancelar os próprios pedidos. (regra 2)
- Só é possível cancelar pedidos com status "Em análise" ou "Aprovado".
- Após o cancelamento, o status muda para "Cancelado" e o pedido continua no histórico.
- Um pedido cancelado não pode mais ser aprovado nem colocado em execução. (regra 3)
- Se o pedido tiver contrato de crédito ativo, o contrato também é cancelado.

---

## Perfil: Agente

### HU-11: Cadastro de agente (UC03)
Como **agente** (empresa ou banco), quero me cadastrar informando nome, CNPJ, endereço e tipo,
para analisar pedidos de aluguel.

**Critérios de aceitação:**
- O tipo deve ser Empresa ou Banco.
- O CNPJ deve ter 14 dígitos e não pode se repetir.
- O agente só pode editar ou excluir os próprios dados.

### HU-12: Consultar pedidos pendentes (UC11)
Como **agente**, quero ver a lista de pedidos aguardando análise,
para escolher quais avaliar.

**Critérios de aceitação:**
- Somente agentes acessam a lista. (regra 4)
- A lista mostra apenas pedidos "Em análise", do mais antigo para o mais recente.
- Pedidos cancelados não aparecem na lista.
- Ao abrir um pedido, o agente vê os vínculos empregatícios e a renda total do cliente.

### HU-10: Avaliar pedido (UC12)
Como **agente**, quero registrar um parecer (aprovado/reprovado) com justificativa,
para concluir a análise financeira do pedido.

**Critérios de aceitação:**
- Somente agentes acessam esta função. (regra 4)
- A avaliação registra o agente, a data, o parecer e a justificativa. (regra 5)
- O status do pedido muda para "Aprovado" ou "Reprovado".
- Somente pedidos "Em análise" podem ser avaliados; pedidos cancelados são recusados. (regra 3)

### HU-13: Colocar contrato em execução (UC13)
Como **agente**, quero confirmar a execução de um pedido que aprovei,
para iniciar o contrato de aluguel.

**Critérios de aceitação:**
- Somente pedidos "Aprovados" podem ir para "Contrato em execução".
- Pedidos cancelados não podem ser colocados em execução. (regra 3)
- Apenas o agente que aprovou o pedido (agente responsável) pode colocá-lo em execução.

### HU-14: Conceder contrato de crédito (UC14)
Como **agente bancário**, quero conceder um contrato de crédito a um pedido aprovado,
para formalizar a liberação dos recursos ao cliente.

**Critérios de aceitação:**
- Somente agentes do tipo Banco podem conceder crédito. (regra 7)
- O pedido precisa estar com status "Aprovado".
- O contrato registra o pedido, o banco concedente, o valor financiado, o prazo em meses e a situação (Ativo, Quitado ou Cancelado).
- Cada pedido pode ter no máximo um contrato de crédito.
- O banco pode alterar a situação dos próprios contratos.

---

## Revisões em relação à Sprint 1

| História | O que mudou | Motivo |
|---|---|---|
| HU-02, 03, 04, 08, 11, 12, 13, 15 | Escritas nesta versão | Na Sprint 1 só as histórias principais foram detalhadas |
| HU-04 | Cliente com pedidos não pode excluir a conta | Preservar o histórico de pedidos (decisão tomada na implementação) |
| HU-07 | Incluído o benefício ("para acompanhar...") e a exibição da avaliação e do contrato | A versão inicial não tinha o "para" |
| HU-09 | Cancelar também cancela o contrato ativo | Descoberto ao implementar o contrato de crédito |
| HU-10 | Incluídos os critérios das regras 3 e 4 | A versão inicial estava sem critérios |
| HU-13 | Só o agente responsável executa o contrato | Decisão de projeto: quem aprova é responsável pelo pedido |
| HU-14 | Removida a "justificativa técnica" | A justificativa já fica na avaliação financeira; o contrato guarda valor, prazo e situação |
| HU-15 | Excluir carro com pedidos é bloqueado | Pedido e automóvel são associação; o histórico deve ser preservado |
