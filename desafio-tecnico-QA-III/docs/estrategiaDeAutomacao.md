# Estratégia de Automação

## Objetivo

Automatizar cenários críticos garantindo rápida validação de regressão e segurança do sistema.

---

## Abordagem

Baseada na pirâmide de testes:

### Base – API

- Login via endpoint
- Endpoint protegido sem token
- Endpoint protegido com token inválido

### Camada intermediária – UI crítica

- Login válido
- Login inválido
- Cadastro de paciente

---

## Justificativa

Esses cenários representam:

- acesso ao sistema
- proteção de dados
- fluxo principal de negócio

A escolha por uma suíte reduzida garante:

- maior estabilidade
- menor flakiness
- execução rápida
- manutenção simples

---

## Técnicas utilizadas

- geração dinâmica de CPF
- interceptação de requisições
- validação de status HTTP
- sincronização com loading Angular