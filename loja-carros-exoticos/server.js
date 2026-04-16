
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Servir arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Rota para a página principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'pages', 'index.html'));
});

// Rota para a página do produto A (Bugatti Chiron)
app.get('/bugatti-chiron', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'pages', 'produtoA.html'));
});

// Rota para a página do produto B (Ferrari SF90 Stradale)
app.get('/ferrari-sf90', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'pages', 'produtoB.html'));
});

// Middleware para lidar com rotas não encontradas (404)
app.use((req, res, next) => {
    res.status(404).send('<h1>404 - Página Não Encontrada</h1>');
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
