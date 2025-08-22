const express = require(`express`);
const app = express();
const PORT = 8081;

app.get("/ano/:ano", (req, res) => {
    try {
        const ano = parseFloat(req.params.ano);

        if (ano == undefined || ano == "" || isNaN(ano)) {
            return res.status(400).send(`campos obrigatórios não preenchidos`);

        }

        if (ano%4 == 0){
            return res.send(`Este ano é bissexto (${ano})`)
        } else {
            return res.send(`Esse ano não é bissexto`)
        }
    } catch (error) {
        console.error("Erro capturado:", error);
        res.status(500).send(`erro interno do servidor`);
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})