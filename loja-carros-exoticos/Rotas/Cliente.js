const express = require('express');
//Função express para manipular as rotas 
const RotasClientes = express.Router();
//Rotas 
RotasClientes.get('/', (req, res) => {
    //código de status
    res.status(200);
    //envio de mensagem para o cliente
    res.send({
        mensagem: "Você acessou a rota de clientes do servidor web"
    });
}); 
RotasClientes.post('/', (req, res) =>{
    //dados a serem inseridos
    const novoCliente = {
        nome: 'Lucas',
        email: 'lucas@email.com',
        telefone: '67123456789',
        senha: '123456'
    };

    //respondendo com os dados
    res.status(200).send({
        mensagem:"O cliente foi salvo com sucesso!",
        cliente: novoCliente
    });
});
RotasClientes.put('/', (req, res) => {
    //responder com a alteração
    res.status(200).send({
        mensagem: "Você acessou o servidor através da rota PUT."
    });
});

//DELETE
// DELETE - remover cliente por id
RotasClientes.delete('/:id', (req, res) => {
    const { id } = req.params;
    res.status(202).send({
        mensagem: "Você acessou o servidor através da rota DELETE."
    });
});

module.exports = RotasClientes;