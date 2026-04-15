mongoimport --db nome_do_banco --collection nome_da_colecao --file dados.json --jsonArray

const { MongoClient } = require('mongodb');
const fs = require('fs');

async function main() {
    const uri = "mongodb://localhost:27017";
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const database = client.db('meu_banco');
        const colecao = database.collection('minha_tabela');

        // Lendo o arquivo JSON
        const dados = JSON.parse(fs.readFileSync('dados.json', 'utf8'));

        // Inserindo múltiplos documentos
        const result = await colecao.insertMany(dados);
        console.log(`${result.insertedCount} documentos inseridos!`);
    } finally {
        await client.close();
    }
}

main().catch(console.error);

const { MongoClient } = require('mongodb');
const fs = require('fs');

async function main() {
    const uri = "mongodb://localhost:27017";
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const database = client.db('meu_banco');
        const colecao = database.collection('minha_tabela');

        // Lendo o arquivo JSON
        const dados = JSON.parse(fs.readFileSync('dados.json', 'utf8'));

        // Inserindo múltiplos documentos
        const result = await colecao.insertMany(dados);
        console.log(`${result.insertedCount} documentos inseridos!`);
    } finally {
        await client.close();
    }
}

main().catch(console.error);

const { MongoClient } = require('mongodb');
const fs = require('fs');

async function sincronizarBanco() {
    const uri = "mongodb://localhost:27017";
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const db = client.db('loja'); // Nome do banco do seu PDF
        const colecao = db.collection('produtos');

        // Lendo o arquivo JSON que você criou
        const dados = JSON.parse(fs.readFileSync('dados.json', 'utf8'));

        // Inserindo os dados (Create do seu exercício prático)
        const result = await colecao.insertMany(dados);
        console.log("Sucesso! Documentos inseridos:", result.insertedCount);

        // Listando para conferir (Read do seu exercício prático)
        const lista = await colecao.find().toArray();
        console.log("Produtos no Banco:", lista);

    } catch (err) {
        console.error("Erro ao conectar:", err);
    } finally {
        await client.close();
    }
}

sincronizarBanco();