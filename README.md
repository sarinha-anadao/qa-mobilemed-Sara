# Desafio Técnico QA – Plataforma MobileMed

## Objetivo

Realizar a análise de qualidade da plataforma MobileMed, incluindo:

- Levantamento e documentação de cenários de teste
- Execução de testes manuais
- Identificação e documentação de bugs com evidências
- Definição de estratégia de automação
- Implementação de automação de testes utilizando Cypress

---

## Estrutura da Entrega

- `docs/` → Documentação de testes (plano, estratégia, execução, BDD)
- `bugs/` → Bugs documentados individualmente
- `evidencias/` → Prints das falhas e execuções
- `automacao/` → Suíte automatizada Cypress

---

## Principais Resultados

### Testes Manuais

- Total executado: 28 cenários
- Falhas encontradas: 8
- Problemas identificados em:
  - validação de login
  - atualização de listagem
  - integridade de regra de negócio
  - paginação
  - idempotência de exames

### Automação

Cenários automatizados:

- Login válido
- Login inválido
- Cadastro de paciente
- Login via API
- Endpoint protegido sem token
- Endpoint protegido com token inválido

Taxa de sucesso da automação: **100%**

---

## Tecnologias Utilizadas

- Cypress
- Angular (frontend)
- NodeJS (backend)
- Docker (banco)

---

## Como executar a automação

```bash
cd automacao
npm install
npx cypress open


---

#  2. PLANO DE TESTES COMPLETO

Arquivo:

```text
docs/planoDeTestes.md

# Plano de Testes – Plataforma MobileMed

## Objetivo

Garantir a qualidade funcional da aplicação MobileMed validando:

- autenticação
- cadastro e manutenção de pacientes
- cadastro e consulta de exames
- segurança de endpoints
- integridade de regras de negócio

---

## Escopo

### Dentro do escopo

- Login e logout
- Cadastro, edição, exclusão e busca de pacientes
- Cadastro, exclusão e consulta de exames
- Paginação
- Validações de campos obrigatórios
- Regras de unicidade
- Segurança de endpoints

### Fora do escopo

- Performance
- Testes mobile
- Testes cross-browser
- Testes de carga

---

## Tipos de Teste Aplicados

- Teste funcional manual
- Teste exploratório
- Teste negativo
- Teste de API
- Teste de regressão
- Automação de testes críticos

---

## Ambiente

- Frontend: http://localhost:4200
- Backend: http://localhost:3000
- Banco: Docker PostgreSQL

---

## Estratégia

Priorização baseada em criticidade:

1. Autenticação
2. Segurança
3. Fluxo principal (cadastro de paciente)
4. Regras de negócio (exames)
5. Usabilidade e validações