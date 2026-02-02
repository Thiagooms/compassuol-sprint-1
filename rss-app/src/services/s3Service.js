import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import dotenv from "dotenv";
import RSSParser from "rss-parser";
import iconv from "iconv-lite";
import { streamToString } from "../util/streamToString.js";

dotenv.config();

const parser = new RSSParser();

const s3Client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        sessionToken: process.env.AWS_SESSION_TOKEN
    }
});

export async function fetchAndSaveRSS() {
    const response = await fetch("https://feeds.folha.uol.com.br/tec/rss091.xml");
    const buffer = await response.arrayBuffer();
    const decoded = iconv.decode(Buffer.from(buffer), "latin1");
    const feed = await parser.parseString(decoded);
    const data = feed.items.map(item => ({
        title: item.title,
        url: item.link,
        description: item.contentSnippet || item.content || "",
        author: item.author
    }));
    const jsonData = JSON.stringify(data, null, 2);
    const command = new PutObjectCommand({
        Bucket: "sprint2-3",
        Key: "rss-data.json",
        Body: jsonData,
        ContentType: "application/json; charset=utf-8"
    });
    await s3Client.send(command);
    return jsonData;
}

export async function getRSSData() {
    const command = new GetObjectCommand({
        Bucket: "sprint2-3",
        Key: "rss-data.json"
    });
    const response = await s3Client.send(command);
    const data = await streamToString(response.Body);
    return JSON.parse(data);
}