var database = require("../database/config")

function listar() {
    var instrucao = `
        select fk_usuario as usuario ,fk_pergunta as pergunta , id_resposta as resposta 
from resposta_questionario
join usuario as u on u.id_usuario = fk_usuario
join pergunta_quest as p on p.id_pergunta = fk_pergunta;;
    `;
    console.log("Executando a instrução SQL: \n" + instrucao);
    return database.executar(instrucao);
}

function cadastrar(id_resposta, fk_usuario, fk_pergunta) {
    var instrucao = `
        INSERT INTO resposta_questionario (id_resposta, fk_usuario, fk_pergunta) 
        VALUES (${id_resposta}, ${fk_usuario}, ${fk_pergunta});
    `;
    console.log("Executando a instrução SQL: \n" + instrucao);
    return database.executar(instrucao);
}

function obterEstatisticas() {
    var instrucao = `
        SELECT 
            (SELECT COUNT(*) FROM usuario) as totalUsuarios,
            (SELECT COUNT(*) FROM resposta_questionario) as totalRespostas,
            ROUND((SELECT COUNT(DISTINCT fk_usuario) FROM resposta_questionario) / COUNT(*) * 100, 2) as taxaParticipacao
        FROM usuario;
    `;
    return database.executar(instrucao).then(resultado => resultado[0]);
}

function obterDistribuicaoAlternativas() {
    var instrucao = `
        SELECT 
            id_resposta,
            COUNT(*) as total
        FROM resposta_questionario
        GROUP BY id_resposta
        ORDER BY id_resposta;
    `;
    console.log("Executando obterDistribuicaoAlternativas:", instrucao);
    return database.executar(instrucao);
}


function obterDistribuicaoTipoConhecimento() {
    var instrucao = `
        SELECT 
            tc.descricao as tipo,
            COUNT(u.id_usuario) as quantidade
        FROM tipo_conhecimento tc
        LEFT JOIN usuario u ON tc.id_tipo = u.id_tipo
        GROUP BY tc.id_tipo, tc.descricao
        ORDER BY tc.id_tipo;
    `;
    console.log("Executando obterDistribuicaoTipoConhecimento:", instrucao);
    return database.executar(instrucao);
}


module.exports = {
    cadastrar,
    listar,
    obterEstatisticas,
    obterDistribuicaoAlternativas,
  obterDistribuicaoTipoConhecimento
  
};