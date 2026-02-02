import express from "express";
import { fetchAndSaveRSS, getRSSData } from "../services/s3Service.js";

const app = express();

app.get('/update', async (req, res) => {
    try {
        const jsonData = await fetchAndSaveRSS();
        res.send({ message: 'RSS atualizado e salvo no S3!', data: jsonData });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Erro ao atualizar o RSS.' });
    }
});

app.get('/data', async (req, res) => {
    try {
        const data = await getRSSData();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Erro ao obter dados do S3' });
    }
});

export default app;