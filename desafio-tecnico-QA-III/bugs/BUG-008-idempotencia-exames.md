# BUG-008 - Cadastro de exames não respeita idempotência

## Módulo
Exames / API

## Severidade
Alta

## Prioridade
Alta

## Passos para reproduzir
1. Enviar requisição de cadastro com idempotencyKey
2. Reenviar mesma requisição com mesma chave

## Resultado esperado
Sistema deve evitar criação de exame duplicado.

## Resultado obtido
Sistema cria registros duplicados.

## Evidência
![bug](../evidencias/api/bug-008-idempotencia-exames.png)

## Impacto
Duplicidade de dados e quebra de regra crítica de negócio.