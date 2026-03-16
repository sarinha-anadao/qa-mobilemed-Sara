# Automação de Testes - MobileMed

## Objetivo
Automatizar os fluxos mais críticos da aplicação MobileMed, cobrindo autenticação, segurança e cadastro de pacientes.

## Ferramenta utilizada
- Cypress

## Cenários automatizados

### API
- Login com sucesso
- Acesso a endpoint protegido sem token
- Acesso a endpoint protegido com token inválido

### UI
- Login com sucesso
- Login com senha inválida
- Cadastro de paciente com sucesso

## Pré-requisitos
Antes de executar os testes, é necessário subir:
- banco de dados via Docker
- backend na porta 3000
- frontend na porta 4200

## Como executar
No terminal, dentro da pasta `automacao`:

```bash
npm install
npx cypress open