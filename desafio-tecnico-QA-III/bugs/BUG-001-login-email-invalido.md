# BUG-001 - Login não valida formato de e-mail antes do envio

## Módulo
Login

## Severidade
Média

## Prioridade
Alta

## Passos para reproduzir
1. Acessar tela de login
2. Informar e-mail inválido
3. Informar senha
4. Clicar em acessar

## Resultado esperado
Sistema deve validar formato do e-mail antes de enviar o formulário.

## Resultado obtido
Sistema envia requisição e retorna erro genérico.

## Evidência
![bug](../evidencias/login/bug-001-email-invalido.png)