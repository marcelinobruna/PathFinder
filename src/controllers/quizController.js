var quizModel = require("../models/quizModel");
function listar(req, res) {
    quizModel.listar().then(function(resultado){
        // precisamos informar que o resultado voltará para o front-end como uma resposta em json
        res.status(200).json(resultado);
    }).catch(function(erro){
        res.status(500).json(erro.sqlMessage);
    })
}
function cadastrar(req, res) {

    console.log("=== INICIANDO CADASTRO ===");
    console.log("Body recebido:", req.body);

    var { fk_usuario, respostas } = req.body;

     console.log("fk_usuario:", fk_usuario);
    console.log("respostas:", respostas);

 if (!fk_usuario || !respostas || !Array.isArray(respostas)) {
        res.status(400).send("Dados inválidos!");
        return;
    }

    console.log(`Vou inserir ${respostas.length} respostas para o usuário ${fk_usuario}`);

    Promise.all(respostas.map(resposta => {
        console.log(`Inserindo: id_resposta=${resposta.id_resposta}, fk_usuario=${fk_usuario}, fk_pergunta=${resposta.fk_pergunta}`);
        return quizModel.cadastrar(resposta.id_resposta, fk_usuario, resposta.fk_pergunta);
    })).then(function(resultados){
        console.log("Todas as respostas foram inseridas com sucesso!");
        res.status(200).send("Respostas salvas com sucesso");
    }).catch(function(erro){
        console.error("ERRO AO INSERIR:", erro);
        res.status(500).json({ erro: erro.message || erro.sqlMessage });
    });
}


async function obterEstatisticas(req, res) {
    try {
        const resultado = await quizModel.obterEstatisticas();
        res.status(200).json(resultado);
    } catch (erro) {
        res.status(500).json(erro.sqlMessage);
    }
}

async function obterDistribuicaoAlternativas(req, res) {
    try {
        const resultado = await quizModel.obterDistribuicaoAlternativas();
        console.log("Distribuição de alternativas:", resultado);
        res.status(200).json(resultado);
    } catch (erro) {
        console.error("Erro em obterDistribuicaoAlternativas:", erro);
        res.status(500).json({ erro: erro.message || erro.sqlMessage });
    }
}
async function obterDistribuicaoTipoConhecimento(req, res) {
    try {
        const resultado = await quizModel.obterDistribuicaoTipoConhecimento();
        console.log("Distribuição por tipo de conhecimento:", resultado);
        res.status(200).json(resultado);
    } catch (erro) {
        console.error("Erro em obterDistribuicaoTipoConhecimento:", erro);
        res.status(500).json({ erro: erro.message || erro.sqlMessage });
    }
}


module.exports = {
    listar,
    cadastrar,
    obterEstatisticas,
    obterDistribuicaoAlternativas,
    obterDistribuicaoTipoConhecimento  
};

