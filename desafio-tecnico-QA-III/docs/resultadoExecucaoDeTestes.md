# Resultado da Execução dos Testes

## Resumo Geral

- Total de cenários executados: 28
- Passou: 16
- Passou com observação: 3
- Passou com ressalva: 1
- Falhou: 8

## Observação
Os cenários com falha ou comportamento inadequado foram documentados individualmente na pasta `bugs/`, acompanhados de evidências.

## Login

| Cenário |          Descrição            | Resultado |                                                          Observações                                             |
|---------|          -----------          |-----------|                                                     ------------------------                                     |
|   01    | Login com credenciais válidas |   Passou  | Usuário autenticado com sucesso e redirecionado para tela de pacientes  |
|   02    | Login com senha inválida | Passou com observação | Sistema bloqueou login corretamente, exibiu mensagem “Senha inválida”, porém também exibiu toast incorreto de campos obrigatórios  |

|   03    | Login com e-mail inválido     | Falhou    | Sistema permitiu envio do formulário sem validar formato do e-mail. Retornou erro genérico de autenticação |
|   04    | Login sem preencher e-mail    | Passou com observação | Sistema bloqueou login corretamente exibindo validação de campo obrigatório |
|   05    | Login sem preencher senha     | Passou    | Sistema bloqueou login e exibiu validação de campo obrigatório corretament              |
|   06    | Logout                        | Passou    | Sistema encerrou a sessão e redirecionou corretamente para a tela de login              |

________________________________________________________________________________________________________________________________________________________

## Pacientes

| Cenário |          Descrição            | Resultado |                                                          Observações                                             |
|---------|          -----------          |-----------|                                                     ------------------------                                     |
|   07    |  Cadastrar paciente válido    |  Passou   |  Paciente cadastrado com sucesso, mensagem de sucesso exibida e registro incluído corretamente na listagem       |
|   08    |  Cadastrar paciente sem nome  |  Passou   | Sistema bloqueou o cadastro, exibiu validação de campo obrigatório no campo Nome e toast informando preenchimento obrigatório |

|   09    |  Cadastrar paciente sem documento | Passou | Sistema bloqueou o cadastro, exibiu validação de campo obrigatório no campo Documento e toast informando preenchimento obrigatório |

|   10    |  Cadastrar paciente documento duplicado | Passou com ressalva | Sistema bloqueou cadastro, porém exibiu mensagem técnica de banco de dados ao usuário |
|   11    |  Editar paciente válido |Falhou | O sistema não atualizou o paciente imediatamente após a edição, aparentando criar duplicidade na listagem e causando inconsistência na paginação. A atualização correta dos dados só ocorreu após refresh manual da página |

|   12    |  Editar paciente documento inválido |Passou | Sistema validou corretamente documento inválido, bloqueando a atualização e exibindo mensagens de erro no campo e alerta na tela |

|   13    |  Excluir paciente | Passou | Paciente removido com sucesso da listagem e tela atualizada automaticamente. Sistema exibiu mensagem de confirmação de exclusão, porém o toast desaparece muito rápido dificultando a captura de evidência |

|   14    |  Buscar paciente | Passou com observação | A busca localiza o paciente ao digitar as primeiras letras do nome, porém não retorna resultados quando o nome completo é informado sem acentuação|

|   15    |  Paginação pacientes | Passou | A paginação funcionou corretamente. Ao alterar a quantidade de itens por página e navegar entre as páginas, o sistema exibiu os registros correspondentes sem erro |

________________________________________________________________________________________________________________________________________________________

## Exames

| Cenário |          Descrição            | Resultado |                                                          Observações                                             |
|---------|          -----------          |-----------|                                                     ------------------------                                     |
|    16   | Cadastrar exame com dados válidos | Falhou | Exame criado porém listagem não atualiza, tela fica carregando e após refresh dados não aparecem corretamente |
|    17   | Cadastrar exame sem modalidade |Passou |  Sistema impediu o cadastro corretamente e exibiu validação de campo obrigatório para modalidade |
|    18   | Cadastrar exame paciente inexistente | Falhou | API permitiu cadastro de exame para paciente inexistente retornando status 201 Created, não validando integridade da regra de negócio |

|    19   | Modalidade válida lista DICOM | Passou | API permitiu o cadastro do exame com modalidade válida da lista DICOM, retornando status 201 Created |
|    20   | Modalidade inválida | Passou  | API impediu o cadastro de exame com modalidade inválida, retornando erro de validação |
|    21   | Excluir exame | Passou | Exame excluído com sucesso via API após envio de requisição DELETE com token válido |
|    22   | Buscar exame | Falhou | Após cadastrar exames com sucesso, a busca geral não retornou registros, apresentando erro 404 com lista vazia |
|    23   | Paginação exames | Falhou | Após criar exames com sucesso, a API não retornou registros na listagem paginada, respondendo com 404 Not Found em todas as páginas consultadas |

________________________________________________________________________________________________________________________________________________________

## API / Segurança

| Cenário |          Descrição            | Resultado |                                                          Observações                                             |
|---------|          -----------          |-----------|                                                     ------------------------                                     |
|    24   | Login via endpoint | Passou  | API autenticou com sucesso usando credenciais válidas e retornou token JWT |
|    25   | Endpoint protegido sem token | Passou  | API negou acesso ao endpoint protegido sem envio de token, retornando erro 401 Unauthorized |
|    26   | Endpoint com token inválido | Passou | A API negou corretamente o acesso ao endpoint protegido quando enviado token inválido, retornando status 401 Unauthorized  |
|    27   | Documento duplicado API | Passou | A API impediu o cadastro de paciente com documento já existente, garantindo a regra de unicidade. Porém, retornou erro técnico (500) com mensagem do banco de dados em vez de resposta amigável. |
|    28   | Idempotência exames | Falhou | API criou exames duplicados ao reenviar requisição com a mesma idempotencyKey, não respeitando regra de idempotência | 

______________________________________________________________________________________

## Automação de Testes (Cypress)

### Resumo da Execução Automatizada

- Total de cenários automatizados: 6  
- Passou: 6  
- Falhou: 0  
- Taxa de sucesso: 100%

---

### Estratégia de Automação

A automação foi implementada utilizando o framework Cypress, com foco nos fluxos críticos da aplicação e nas regras de segurança.

A definição dos cenários automatizados seguiu o conceito da pirâmide de testes, priorizando cenários rápidos, confiáveis e de maior valor para o negócio, como autenticação, proteção de endpoints e o fluxo principal de cadastro de pacientes.

Optou-se por uma suíte enxuta e estável, evitando a automação de cenários com alta dependência de dados ou maior propensão a flakiness, garantindo assim maior confiabilidade na execução.

---

### Cenários Automatizados

| ID | Cenário | Tipo | Resultado | Observações |
|----|--------|------|-----------|------------|
| A01 | Login com credenciais válidas | UI | Passou | Usuário autenticado e redirecionado corretamente para a tela de pacientes |
| A02 | Login com senha inválida | UI | Passou | Sistema bloqueou o acesso e exibiu mensagem de erro conforme esperado |
| A03 | Cadastro de paciente com dados válidos | UI | Passou | Paciente cadastrado com sucesso e requisição confirmada via intercept da API |
| A04 | Login via endpoint de autenticação | API | Passou | API retornou sucesso e token JWT válido |
| A05 | Acesso a endpoint protegido sem token | API | Passou | API negou o acesso retornando status 401 Unauthorized |
| A06 | Acesso a endpoint protegido com token inválido | API | Passou | API bloqueou corretamente a requisição com status 401 Unauthorized |

---

### Evidências

As evidências da execução dos testes automatizados estão disponíveis na pasta:
evidencias/automacao/

______________________________________________________________________________________


Contendo capturas de tela da execução da suíte no Cypress com todos os cenários passando.

---

### Observações Técnicas da Automação

- Foi implementada geração dinâmica de CPF válido para evitar falhas por duplicidade de dados durante o cadastro de pacientes.
- Elementos da interface baseados em Angular Material exigiram interações com `{ force: true }` devido à presença de overlays e estados de loading.
- Utilizou-se interceptação de requisições (`cy.intercept`) para validação do retorno da API durante o fluxo de cadastro.
- A automação foi mantida com escopo reduzido propositalmente, priorizando estabilidade, legibilidade e valor funcional para a entrega do desafio.

## Resumo Geral

### Execução Manual
- Total de cenários executados: 28
- Passou: 16
- Passou com observação: 3
- Passou com ressalva: 1
- Falhou: 8

### Execução Automatizada
- Total de cenários automatizados: 6
- Passou: 6
- Falhou: 0

## Conclusão

Durante a execução dos testes foi possível identificar falhas relevantes relacionadas à validação de dados, atualização de interface, integridade de regras de negócio e comportamento da API.

A automação dos fluxos críticos contribuiu para validar a estabilidade dos principais pontos de acesso ao sistema, garantindo maior confiança na execução de regressões.

A abordagem adotada buscou equilibrar profundidade técnica, cobertura funcional e estabilidade da suíte, priorizando cenários de maior risco e impacto para o negócio.