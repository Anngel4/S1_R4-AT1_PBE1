const express = require('express');
const app = express();
const PORT = 8081;

app.get("/adicao/:numUm/:numDois", (req, res) => {

    const numUm = parseFloat(req.params.numUm); //um por vez: const {nome, idade} = req.params; eh a coleta do PATH PARAMETERS
    const numDois = parseFloat(req.params.numDois);

    try {
        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`campos obrigatórios não preenchidos`)

        }

        const soma = numDois+numUm
        res.send(`Bom dia flor do dia! Então a soma é ${soma}`);
        
    } catch (error) {
        console.error("Erro capturado:", error);
        res.status(500). send (`erro interno do servidor`);

    }

});


//subtracao
app.get("/subtracao/:numUm/:numDois", (req, res) => {

    const numUm = parseFloat(req.params.numUm); //um por vez: const {nome, idade} = req.params; eh a coleta do PATH PARAMETERS
    const numDois = parseFloat(req.params.numDois);

    try {
        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`campos obrigatórios não preenchidos`)

        }

        const subtracao = numUm-numDois
        res.send(`Bom dia flor do dia! Então a subtração é ${subtracao}`);
        
    } catch (error) {
        console.error("Erro capturado:", error);
        res.status(500). send (`erro interno do servidor`);

    }

});

app.get("/multiplicacao/:numUm/:numDois", (req, res) => {

    const numUm = parseFloat(req.params.numUm); //um por vez: const {nome, idade} = req.params; eh a coleta do PATH PARAMETERS
    const numDois = parseFloat(req.params.numDois);

    try {
        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`campos obrigatórios não preenchidos`)

        }

        const multiplicacao = numUm * numDois
        res.send(`Bom dia flor do dia! Então a multiplicação é ${multiplicacao}`);
        
    } catch (error) {
        console.error("Erro capturado:", error);
        res.status(500). send (`erro interno do servidor`);

    }

});

app.get("/divisao/:numUm/:numDois", (req, res) => {

    const numUm = parseFloat(req.params.numUm); //um por vez: const {nome, idade} = req.params; eh a coleta do PATH PARAMETERS
    const numDois = parseFloat(req.params.numDois);

    try {
        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`campos obrigatórios não preenchidos`)

        }

        const divisao = numUm/numDois
        res.send(`Bom dia flor do dia! Então a divisao é ${divisao}`);
        
    } catch (error) {
        console.error("Erro capturado:", error);
        res.status(500). send (`erro interno do servidor`);

    }

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})




