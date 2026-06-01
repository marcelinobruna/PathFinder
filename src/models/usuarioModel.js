var database = require('../database/config');

function autenticar(email, senha) {

    console.log("ACESSEI O USUARIO MODEL");

    var instrucaoSql = `
        SELECT id_usuario as id, nome, email, senha, id_tipo 
        FROM usuario 
        WHERE email = '${email}' AND senha = '${senha}';
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);

    return database.executar(instrucaoSql);
}

function cadastrar(nome, email, cpf, dataNascimento, senha, idTipo) {

    console.log("ACESSEI O USUARIO MODEL");

    var instrucaoSql = `
        INSERT INTO usuario 
        (nome, email, cpf, data_nascimento, senha, id_tipo) 
        VALUES 
        ('${nome}', '${email}', '${cpf}', '${dataNascimento}', '${senha}', ${idTipo});
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);

    return database.executar(instrucaoSql);
}

function buscarTipoUsuario(idUsuario) {

    var instrucaoSql = `
        SELECT 
            u.id_usuario,
            u.nome,
            u.email,
            u.id_tipo,
            tc.descricao as tipo_conhecimento
        FROM usuario u
        JOIN tipo_conhecimento tc 
            ON u.id_tipo = tc.id_tipo
        WHERE u.id_usuario = ${idUsuario};
    `;

    return database.executar(instrucaoSql);
}

module.exports = {
    autenticar,
    cadastrar,
    buscarTipoUsuario
};