# Histórias de Usuário

## Perfil: Cliente

### HU-01: Cadastro de cliente (UC02)
Como cliente, quero me cadastrar informando nome, CPF, RG, endereço e profissão,
para poder solicitar aluguéis.

**Critérios de aceitação:**
- CPF e e-mail não podem estar repetidos.
- Campos obrigatórios devem ser validados antes de salvar.
- A senha é armazenada criptografada.

### HU-05: Vínculos de rendimento (UC05)
Como cliente, quero registrar minhas entidades empregadoras e rendimentos,
para que o agente avalie minha capacidade financeira.

**Critérios de aceitação:**
- No máximo 3 vínculos; o 4º é recusado com mensagem de erro.
- O rendimento deve ser um valor positivo.

### HU-06: Criar pedido (escolher carro e período) (UC07)
Como cliente, quero criar um pedido, escolhendo o automóvel e o período de aluguel, para solicitar o aluguel do carro que preciso.

**Critérios de aceitação**
-Somente clientes logados podem criar pedidos. (regra 1)
- O pedido fica associado automaticamente ao cliente logado. (regra 2)
- A data de término deve ser posterior à data de início.
- A data de criação é registrada automaticamente.
- O pedido é criado com status "Em análise".

### HU-07 Ver meus pedidos e o status (UC08)
Como cliente, quero ver meu próprio pedido e visualizar os status do mesmo.
**Critérios de aceitação**
-A lista mostra o automóvel, o período de aluguel, a data de criação e o status.
-O cliente não pode acessar o pedido de outros clientes.
-Na lista aparecem o carro e o período de alguel escolhidos, e o status ("Em análise", "Aprovado" ou "Reprovado", "Cancelado" e "Contrato em execução").

### HU-09: Cancelar pedido (UC10)
Como cliente, quero cancelar um pedido que fiz,
para desistir do aluguel caso eu mude de planos.

**Critérios de aceitação:**
- O cliente só pode cancelar os próprios pedidos. (regra 2)
- Só é possível cancelar pedidos com status "Em análise" ou "Aprovado".
- Após o cancelamento, o status muda para "Cancelado".
- Um pedido cancelado não pode mais ser aprovado nem colocado em execução. (regra 3)

## Perfil: Agente

### HU-10: Avaliar pedido (UC12)
Como agente, quero registrar um parecer (aprovado/reprovado) com justificativa,
para concluir a análise financeira do pedido.

### HU-14: Conceder contrato de crédito (UC14)
Como agente bancário, quero conceder um contrato de crédito com justificativa técnica,
para formalizar a liberação dos recursos ao cliente após a aprovação da análise financeira.

**Critérios de aceitação:**
- Somente agentes do tipo Banco podem conceder crédito. (regra 7)
- O pedido precisa estar com status "Aprovado".
- O contrato registra o pedido, o banco concedente, o valor financiado, o prazo em meses e a situação do crédito.
- Cada pedido pode ter no máximo um contrato de crédito.    