# BUG-004 - Edição de paciente não atualiza corretamente a listagem

## Módulo
Pacientes

## Severidade
Alta

## Prioridade
Alta

## Passos para reproduzir
1. Acessar tela de pacientes
2. Selecionar paciente existente
3. Clicar em editar
4. Alterar dados válidos
5. Clicar salvar

## Resultado esperado
Listagem deve atualizar imediatamente exibindo dados atualizados.

## Resultado obtido
Sistema aparenta duplicar registro ou não atualizar listagem até realizar refresh manual.

## Evidência
![bug](../evidencias/pacientes/bug-004-edicao-paciente.png)

## Impacto
Inconsistência visual e perda de confiança na informação exibida.