# Casos de Teste - Plataforma MobileMed


# Funcionalidade: Login na plataforma

# Cenário 01: Login com credenciais válidas
**Dado que** o usuário esteja na tela de login  
**Quando** informar um e-mail válido e uma senha válida  
**E** clicar no botão "Acessar"  
**Então** o sistema deve autenticar o usuário com sucesso  
**E** redirecioná-lo para a tela inicial da aplicação  

# Cenário 02: Login com senha inválida
**Dado que** o usuário esteja na tela de login  
**Quando** informar um e-mail válido e uma senha inválida  
**E** clicar no botão "Acessar"  
**Então** o sistema deve impedir o login  
**E** exibir uma mensagem de erro ao usuário  

# Cenário 03: Login com e-mail inválido
**Dado que** o usuário esteja na tela de login  
**Quando** informar um e-mail inválido e uma senha qualquer  
**E** clicar no botão "Acessar"  
**Então** o sistema deve impedir o login  
**E** exibir uma mensagem de erro ao usuário  

# Cenário 04: Login sem preencher o e-mail
**Dado que** o usuário esteja na tela de login  
**Quando** deixar o campo e-mail em branco  
**E** informar a senha  
**E** clicar no botão "Acessar"  
**Então** o sistema deve impedir o login  
**E** exibir validação de campo obrigatório  

# Cenário 05: Login sem preencher a senha
**Dado que** o usuário esteja na tela de login  
**Quando** informar o e-mail  
**E** deixar o campo senha em branco  
**E** clicar no botão "Acessar"  
**Então** o sistema deve impedir o login  
**E** exibir validação de campo obrigatório  

# Cenário 06: Realizar logout com sucesso
**Dado que** o usuário esteja autenticado na aplicação  
**Quando** clicar na opção "Sair"  
**Então** o sistema deve encerrar a sessão do usuário  
**E** redirecioná-lo para a tela de login  
________________________________________________________________________________________________________________________________________________

# Funcionalidade: Gestão de pacientes

# Cenário 07: Cadastrar paciente com dados válidos
**Dado que** o usuário esteja autenticado na aplicação  
**E** esteja na tela de pacientes  
**Quando** clicar em "Novo Paciente"  
**E** informar um nome válido  
**E** informar um documento válido e único  
**E** clicar em "Salvar"  
**Então** o sistema deve cadastrar o paciente com sucesso  
**E** exibi-lo na listagem de pacientes  

# Cenário 08: Cadastrar paciente sem informar nome
**Dado que** o usuário esteja autenticado na aplicação  
**E** esteja na tela de pacientes  
**Quando** clicar em "Novo Paciente"  
**E** deixar o campo nome em branco  
**E** informar um documento válido  
**E** clicar em "Salvar"  
**Então** o sistema deve impedir o cadastro  
**E** exibir mensagem de campo obrigatório  

# Cenário 09: Cadastrar paciente sem informar documento
**Dado que** o usuário esteja autenticado na aplicação  
**E** esteja na tela de pacientes  
**Quando** clicar em "Novo Paciente"  
**E** informar um nome válido  
**E** deixar o campo documento em branco  
**E** clicar em "Salvar"  
**Então** o sistema deve impedir o cadastro  
**E** exibir mensagem de campo obrigatório  

# Cenário 10: Cadastrar paciente com documento duplicado
**Dado que** já exista um paciente cadastrado com determinado documento  
**Quando** o usuário tentar cadastrar um novo paciente com o mesmo documento  
**Então** o sistema deve impedir o cadastro  
**E** exibir uma mensagem informando que o documento já existe  

# Cenário 11: Editar paciente com dados válidos
**Dado que** exista um paciente cadastrado  
**E** o usuário esteja na tela de pacientes  
**Quando** clicar em editar  
**E** alterar os dados para valores válidos  
**E** clicar em "Salvar"  
**Então** o sistema deve atualizar os dados do paciente com sucesso  

# Cenário 12: Editar paciente com documento inválido
**Dado que** exista um paciente cadastrado  
**Quando** o usuário editar o paciente  
**E** informar um documento inválido  
**E** clicar em "Salvar"  
**Então** o sistema deve impedir a atualização  
**E** exibir mensagem de validação  

# Cenário 13: Excluir paciente com sucesso
**Dado que** exista um paciente cadastrado sem impedimentos para exclusão  
**Quando** o usuário clicar no botão de excluir  
**Então** o sistema deve remover o paciente da listagem com sucesso  

# Cenário 14: Buscar paciente existente
**Dado que** existam pacientes cadastrados  
**Quando** o usuário buscar por nome, e-mail ou telefone no campo de pesquisa  
**Então** o sistema deve exibir os pacientes correspondentes ao filtro informado  

# Cenário 15: Validar paginação da listagem de pacientes
**Dado que** existam pacientes suficientes para paginação  
**Quando** o usuário navegar entre as páginas da listagem  
**Então** o sistema deve exibir corretamente os registros correspondentes a cada página  

_____________________________________________________________________________________________________________________________________________________________

# Funcionalidade: Gestão de exames

# Cenário 16: Cadastrar exame com dados válidos
**Dado que** exista um paciente cadastrado  
**E** o usuário esteja autenticado na aplicação  
**Quando** acessar a tela de exames do paciente  
**E** selecionar uma modalidade válida  
**E** clicar em "Salvar"  
**Então** o sistema deve cadastrar o exame com sucesso  
**E** exibi-lo na listagem de exames  

# Cenário 17: Tentar cadastrar exame sem informar modalidade
**Dado que** exista um paciente cadastrado  
**Quando** o usuário iniciar o cadastro de um exame  
**E** não selecionar uma modalidade  
**E** clicar em "Salvar"  
**Então** o sistema deve impedir o cadastro  
**E** exibir mensagem de campo obrigatório  

# Cenário 18: Tentar cadastrar exame para paciente inexistente
**Dado que** o paciente informado não exista na base  
**Quando** for realizada uma solicitação de cadastro de exame  
**Então** o sistema deve impedir o cadastro  
**E** retornar erro informando que o paciente não existe  

# Cenário 19: Cadastrar exame com modalidade válida da lista DICOM
**Dado que** exista um paciente cadastrado  
**Quando** o usuário selecionar uma das modalidades válidas disponíveis  
**E** clicar em "Salvar"  
**Então** o sistema deve cadastrar o exame com sucesso  

# Cenário 20: Tentar cadastrar exame com modalidade inválida
**Dado que** exista um paciente cadastrado  
**Quando** for enviada uma modalidade fora da lista permitida  
**Então** o sistema deve impedir o cadastro  
**E** retornar erro de validação  

# Cenário 21: Excluir exame com sucesso
**Dado que** exista um exame cadastrado  
**Quando** o usuário clicar no botão de excluir exame  
**Então** o sistema deve remover o exame da listagem  

# Cenário 22: Buscar exame existente
**Dado que** existam exames cadastrados  
**Quando** o usuário realizar uma busca  
**Então** o sistema deve exibir os exames correspondentes ao filtro informado  

# Cenário 23: Validar paginação da listagem de exames
**Dado que** existam exames suficientes para paginação  
**Quando** o usuário navegar entre as páginas  
**Então** o sistema deve exibir corretamente os exames em cada página  

___________________________________________________________________________________________________________________________________________________________________

# Funcionalidade: Regras de negócio e segurança da API

# Cenário 24: Autenticar via endpoint de login com sucesso
**Dado que** o usuário possua credenciais válidas  
**Quando** enviar uma requisição para `POST /auth/login`  
**Então** a API deve retornar sucesso  
**E** fornecer um token JWT válido  

# Cenário 25: Acessar endpoint protegido sem token
**Dado que** o usuário não esteja autenticado  
**Quando** tentar acessar um endpoint protegido  
**Então** a API deve negar o acesso  
**E** retornar erro de autenticação  

# Cenário 26: Acessar endpoint protegido com token inválido
**Dado que** o usuário envie um token inválido  
**Quando** acessar um endpoint protegido  
**Então** a API deve negar o acesso  
**E** retornar erro de autenticação  

# Cenário 27: Garantir unicidade do documento do paciente
**Dado que** já exista um paciente com determinado documento  
**Quando** uma nova requisição tentar cadastrar o mesmo documento  
**Então** a API deve impedir a duplicidade  

# Cenário 28: Garantir idempotência no cadastro de exames
**Dado que** uma requisição de cadastro de exame já tenha sido processada com determinada `idempotencyKey`  
**Quando** a mesma requisição for reenviada  
**Então** o sistema não deve criar um novo exame duplicado