const express = require(`express`);
const app = express();
const PORT = 8081;

//código 
app.get ("/saudacao/:nome", (req, res) => {
    try {
        const nome = req.params.nome;
        const hora = parseInt (req.query.hora);

        if (nome == undefined || nome == "" || !isNaN (nome) || hora == undefined || hora == "" ||isNaN (hora)){
            return res.status(400).send(`campos obrigatórios não preenchidos`)
        } 

        if (hora<0 || hora>24){
            return res.send(`Hora inválida`);
        }

        if (hora<12){
            return res.send(`Bom dia, ${nome}, tudo bem?`);
        } else if (hora<19){
            return res.send(`Boa tarde, ${nome}, tudo bem?`)
        } else if (hora<24){
            return res.send(`Boa noite, ${nome}, tudo bem?`)
        }

    } catch (error) {
        console.error("Erro capturado:", error);
        res.status(500).send(`erro interno do servidor`);
    }
})

//linha final do codigo
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})