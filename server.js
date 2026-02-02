import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import rssRoutes from "./rss-app/src/routes/rssRoutes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "view")));
app.use(express.static(path.join(__dirname, "public")));
app.use("/api", rssRoutes);
app.use(express.static(path.join(__dirname, "rss-app", "static")));
app.get('/data', (req, res) => {
    res.sendFile(path.join(__dirname, 'rss-app', 'src', 'public', 'index.html'));
});


app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});