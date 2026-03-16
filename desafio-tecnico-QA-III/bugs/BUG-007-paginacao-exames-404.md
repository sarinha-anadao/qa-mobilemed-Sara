# BUG-007 - Paginação de exames retorna 404 em todas as páginas

## Módulo
Exames

## Severidade
Alta

## Prioridade
Alta

## Passos para reproduzir
1. Cadastrar exames
2. Acessar listagem paginada
3. Navegar entre páginas

## Resultado esperado
Sistema deve exibir exames corretamente em cada página.

## Resultado obtido
API retorna 404 em todas as páginas.

## Evidência
![bug](../evidencias/exames/bug-007-paginacao-exames-404.png)

## Impacto
Listagem torna-se inutilizável.