# BUG-002 - Login com senha inválida exibe mensagem incorreta de campos obrigatórios

## Módulo
Login

## Severidade
Baixa

## Prioridade
Média

## Passos para reproduzir
1. Acessar a tela de login
2. Informar e-mail válido
3. Informar senha inválida
4. Clicar em acessar

## Resultado esperado
Sistema deve exibir apenas mensagem informando senha inválida.

## Resultado obtido
Sistema bloqueia login corretamente, porém exibe também toast incorreto de campos obrigatórios.

## Evidência
![bug](../evidencias/login/bug-002-toast-incorreto.png)

## Impacto
Mensagem incorreta pode confundir o usuário sobre a causa do erro.