# BUG-006 - Busca de exames retorna 404 mesmo após cadastro

## Módulo
Exames

## Severidade
Alta

## Prioridade
Alta

## Passos para reproduzir
1. Cadastrar exame com sucesso
2. Acessar funcionalidade de busca
3. Informar filtro válido
4. Executar busca

## Resultado esperado
Sistema deve retornar exames cadastrados.

## Resultado obtido
Sistema retorna erro 404 e lista vazia.

## Evidência
![bug](../evidencias/exames/bug-006-busca-exames-404.png)

## Impacto
Usuário não consegue localizar exames cadastrados.