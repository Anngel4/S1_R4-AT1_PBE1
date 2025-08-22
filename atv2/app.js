const express = require(`express`);
const app = express();
const PORT = 8081;

app.get("/calculadora", (req, res) => {

    try {

        const numUm = parseFloat(req.query.numUm);
        const numDois = parseFloat(req.query.numDois);
        const operacao = req.query.operacao;

        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send(`campos obrigatórios não preenchidos`)

        }

        if (operacao == "soma") {
            const resultado = (numUm + numDois);
            res.send(`O resultado desta soma é ${resultado}`);
        }

        if (operacao == "subtracao") {
            const resultado = (numUm - numDois);
            res.send(`O resultado desta subtração é ${resultado}`);
        }

        if (operacao == "multiplicacao") {
            const resultado = (numUm * numDois);
            res.send(`O resultado desta multiplicação é ${resultado}`);
        }

        if (operacao == "divisao") {
            const resultado = (numUm / numDois);
            res.send(`O resultado desta divisão é ${resultado}`);
        }

    } catch (error){
        console.error("Erro capturado:", error);
        res.status(500). send (`erro interno do servidor`);
    }    
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})