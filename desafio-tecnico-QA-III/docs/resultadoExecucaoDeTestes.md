# Resultado da Execução dos Testes

## Resumo Geral

* Total de cenários executados: **28**
* Passou: **16**
* Passou com observação: **3**
* Passou com ressalva: **1**
* Falhou: **8**

---

## Observações Gerais

Os cenários que apresentaram falha ou comportamento inadequado foram documentados individualmente na pasta **`bugs/`**, acompanhados das respectivas evidências.

---

# Login

| Cenário | Descrição                     | Resultado             | Observações                                                                                                                            |
| ------- | ----------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 01      | Login com credenciais válidas | Passou                | Usuário autenticado e redirecionado corretamente para tela de pacientes                                                                |
| 02      | Login com senha inválida      | Passou com observação | Sistema bloqueou login corretamente e exibiu mensagem “Senha inválida”, porém também apresentou toast incorreto de campos obrigatórios |
| 03      | Login com e-mail inválido     | Falhou                | Sistema permitiu envio do formulário sem validar formato do e-mail, retornando erro genérico de autenticação                           |
| 04      | Login sem preencher e-mail    | Passou com observação | Sistema bloqueou login exibindo validação de campo obrigatório                                                                         |
| 05      | Login sem preencher senha     | Passou                | Sistema bloqueou login e exibiu validação correta de campo obrigatório                                                                 |
| 06      | Logout                        | Passou                | Sistema encerrou sessão e redirecionou corretamente para tela de login                                                                 |

---

# Pacientes

| Cenário | Descrição                        | Resultado             | Observações                                                                                |
| ------- | -------------------------------- | --------------------- | ------------------------------------------------------------------------------------------ |
| 07      | Cadastrar paciente válido        | Passou                | Registro criado com sucesso e exibido corretamente na listagem                             |
| 08      | Cadastrar paciente sem nome      | Passou                | Sistema bloqueou cadastro exibindo validação obrigatória no campo Nome                     |
| 09      | Cadastrar paciente sem documento | Passou                | Sistema bloqueou cadastro exibindo validação obrigatória no campo Documento                |
| 10      | Documento duplicado              | Passou com ressalva   | Cadastro bloqueado, porém exibiu mensagem técnica de banco ao usuário                      |
| 11      | Editar paciente válido           | Falhou                | Sistema não atualizou imediatamente a listagem, aparentando duplicidade até refresh manual |
| 12      | Editar documento inválido        | Passou                | Sistema validou corretamente impedindo atualização                                         |
| 13      | Excluir paciente                 | Passou                | Exclusão realizada com sucesso, porém toast desaparece muito rápido                        |
| 14      | Buscar paciente                  | Passou com observação | Busca falha quando nome completo é informado sem acentuação                                |
| 15      | Paginação pacientes              | Passou                | Paginação funcionou corretamente                                                           |

---

# Exames

| Cenário | Descrição                         | Resultado | Observações                                                                           |
| ------- | --------------------------------- | --------- | ------------------------------------------------------------------------------------- |
| 16      | Cadastrar exame válido            | Falhou    | Exame criado mas listagem não atualiza e dados não aparecem corretamente após refresh |
| 17      | Cadastro sem modalidade           | Passou    | Sistema bloqueou corretamente exibindo validação obrigatória                          |
| 18      | Cadastro com paciente inexistente | Falhou    | API permitiu cadastro retornando 201 Created sem validar regra de negócio             |
| 19      | Modalidade válida DICOM           | Passou    | Cadastro permitido corretamente                                                       |
| 20      | Modalidade inválida               | Passou    | API bloqueou cadastro retornando erro de validação                                    |
| 21      | Excluir exame                     | Passou    | Exclusão realizada com sucesso via endpoint DELETE                                    |
| 22      | Buscar exame                      | Falhou    | API retornou 404 mesmo após cadastro de exames                                        |
| 23      | Paginação exames                  | Falhou    | API não retornou registros paginados, sempre respondendo 404                          |

---

# API / Segurança

| Cenário | Descrição                    | Resultado | Observações                                             |
| ------- | ---------------------------- | --------- | ------------------------------------------------------- |
| 24      | Login via endpoint           | Passou    | API retornou token JWT válido                           |
| 25      | Endpoint protegido sem token | Passou    | API retornou 401 Unauthorized                           |
| 26      | Endpoint com token inválido  | Passou    | Acesso corretamente negado                              |
| 27      | Documento duplicado via API  | Passou    | Regra respeitada porém retorno técnico 500              |
| 28      | Idempotência exames          | Falhou    | API criou registros duplicados ignorando idempotencyKey |

---

# Automação de Testes (Cypress)

## Resumo

* Cenários automatizados: **6**
* Passou: **6**
* Taxa de sucesso: **100%**

---

## Estratégia

A automação foi implementada com **Cypress**, priorizando fluxos críticos e cenários de maior valor de negócio, seguindo o conceito da **Pirâmide de Testes**.

Optou-se por uma suíte enxuta e estável, evitando cenários com alta dependência de dados ou propensão a flakiness.

---

## Cenários Automatizados

| ID  | Cenário                      | Tipo | Resultado |
| --- | ---------------------------- | ---- | --------- |
| A01 | Login válido                 | UI   | Passou    |
| A02 | Login senha inválida         | UI   | Passou    |
| A03 | Cadastro paciente válido     | UI   | Passou    |
| A04 | Login endpoint               | API  | Passou    |
| A05 | Endpoint protegido sem token | API  | Passou    |
| A06 | Endpoint com token inválido  | API  | Passou    |

---

## Evidências

As evidências estão disponíveis em:

```
evidencias/automacao/
```

---

## Observações Técnicas

* Geração dinâmica de CPF para evitar duplicidade
* Uso de `cy.intercept` para validação de requisições
* Uso pontual de `{ force: true }` devido a overlays do Angular Material
* Escopo reduzido propositalmente visando estabilidade

---

# Conclusão

Foram identificadas falhas relevantes relacionadas a:

* Validação de dados
* Atualização de interface
* Integridade de regras de negócio
* Comportamento inconsistente da API

A automação dos fluxos críticos aumentou a confiabilidade das regressões e contribuiu para validação dos principais pontos do sistema.
