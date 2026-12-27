//1. Arquivo do servidor (servidor.js)
//É responsável por criar o servidor HTTP e disponibilizar os dados.

var http = require('http');

http.createServer(function(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.writeHead(200, { 'Content-Type': 'application/json' });

    let numero = {
        temperatura: Math.round(Math.random() * 10),
        nivel: Math.round(Math.random() * 10),
        pressao: Math.round(Math.random() * 10)
    }

    res.end(JSON.stringify(numero));
}).listen(8080);

//.listen(8080): Faz o servidor ficar escutando na porta 8080.

















