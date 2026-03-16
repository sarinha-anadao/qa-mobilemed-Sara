# BUG-005 - API permite cadastro de exame para paciente inexistente

## Módulo
Exames / API

## Severidade
Alta

## Prioridade
Alta

## Passos para reproduzir
1. Enviar requisição de cadastro de exame
2. Informar paciente inexistente
3. Informar modalidade válida
4. Enviar requisição

## Resultado esperado
API deve bloquear cadastro e retornar erro informando paciente inexistente.

## Resultado obtido
API permite cadastro retornando status 201 Created.

## Evidência
![bug](../evidencias/api/bug-005-paciente-inexistente-api.png)

## Impacto
Violação de regra crítica de negócio e integridade de dados.