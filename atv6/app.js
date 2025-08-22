const express = require('express');
const app = express();
const PORT = 8081;

app.get("/imc", (req, res) => {

    try {
        const peso = parseFloat(req.query.peso);
        const altura = parseFloat(req.query.altura);
        if (peso == undefined || peso == "" || isNaN(peso) || altura == undefined || altura == "" || isNaN(altura)) {
            return res.status(400).send(`campos obrigatórios não preenchidos`)

        }
        let imc = peso / (altura * altura)

        if (imc < 18.5) {
            return res.send(`o seu imc é de ${imc} abaixo do peso`);
        } else if (imc < 25) {
            return res.send(`o seu imc é de ${imc} Peso normal`);
        } else if (imc < 30) {
            return res.send(`seu imc é ${imc}. Sobrepeso`);
        } else if (imc < 35) {
            return res.send(`seu imc é ${imc}. Obesidade classe I`);
        } else if (imc < 40) {
            return res.send(`seu imc é ${imc}. Obesidade classe II`);
        } else if (imc >= 40) {
            return res.send(`seu imc é ${imc} Obesidade classe III` );
        }


    } catch (error) {
        console.error("Erro capturado:", error);
        res.status(500).send(`erro interno do servidor`);
    }

});

//
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})