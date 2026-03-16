# Plano de Testes - Plataforma MobileMed

## Objetivo
Validar as funcionalidades principais da plataforma MobileMed, cobrindo autenticação, gestão de pacientes, gestão de exames e regras de segurança da API, a fim de verificar se o sistema atende aos requisitos funcionais e de negócio descritos na documentação do projeto.

## Escopo
Foram considerados testes nas seguintes funcionalidades:
- Login e logout
- Cadastro de pacientes
- Edição de pacientes
- Exclusão de pacientes
- Busca de pacientes
- Paginação da listagem de pacientes
- Cadastro de exames
- Exclusão de exames
- Busca de exames
- Paginação da listagem de exames
- Regras de autenticação da API
- Validação de unicidade do documento do paciente
- Validação de idempotência no cadastro de exames

## Fora de escopo
Não fizeram parte desta entrega:
- Testes de performance
- Testes de carga
- Testes de acessibilidade
- Testes mobile
- Testes cross-browser
- Testes automatizados de ponta a ponta completos para todos os cenários

## Ambiente de testes
- Frontend: http://localhost:4200
- Backend: http://localhost:3000
- Swagger: http://localhost:3000/docs
- Banco de dados: PostgreSQL via Docker Compose

## Credenciais utilizadas
- Email: adm@gmail.com
- Senha: muka123

## Tipos de testes executados
- Testes manuais funcionais
- Testes exploratórios
- Testes de validação de regras de negócio
- Testes básicos de API

## Abordagem
A execução dos testes foi realizada com base nos casos de teste definidos em formato BDD, priorizando os fluxos principais da aplicação e as regras de negócio descritas no README do projeto. Os cenários foram registrados com seus respectivos resultados e, quando necessário, convertidos em relatórios de defeito com evidências.

## Critérios de sucesso
Foram considerados critérios de sucesso:
- autenticação correta do usuário
- bloqueio de acessos indevidos
- validação de campos obrigatórios
- persistência correta de dados
- retorno adequado dos endpoints
- respeito às regras de negócio da aplicação