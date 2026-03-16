# BUG-003 - Cadastro de paciente com documento duplicado exibe erro técnico

## Módulo
Pacientes

## Severidade
Média

## Prioridade
Alta

## Passos para reproduzir
1. Acessar tela de pacientes
2. Clicar em novo paciente
3. Informar nome válido
4. Informar documento já existente
5. Clicar salvar

## Resultado esperado
Sistema deve impedir cadastro e exibir mensagem amigável informando que documento já existe.

## Resultado obtido
Sistema bloqueia cadastro porém exibe mensagem técnica relacionada ao banco de dados.

## Evidência
![bug](../evidencias/pacientes/bug-003-documento-duplicado.png)

## Impacto
Usuário final recebe mensagem técnica e não compreensível.