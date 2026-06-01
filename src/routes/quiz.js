var express = require("express");
var router = express.Router();

var quizController = require("../controllers/quizController");

router.post("/cadastrar", function (req, res) {
    // função a ser chamada quando acessar /carros/cadastrar
    quizController.cadastrar(req, res);
});

router.get("/listar", function (req, res) {
    // função a ser chamada quando acessar /carros/listar
    quizController.listar(req, res);
});
router.get("/estatisticas", function (req, res) {
    quizController.obterEstatisticas(req, res);
});

router.get("/distribuicao-alternativas", function (req, res) {
    quizController.obterDistribuicaoAlternativas(req, res);
});

router.get("/distribuicao-tipo-conhecimento", function (req, res) {
    quizController.obterDistribuicaoTipoConhecimento(req, res);
});

module.exports = router;