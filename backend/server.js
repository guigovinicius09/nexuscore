require("dotenv").config();
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());

// Verifica se a pasta database existe
const dir = "./database";
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

// Conecta ao banco
const db = new Database("database/test.db");

// Criar tabelas caso não existam (Prevenção de erro 500)
db.exec(`
  CREATE TABLE IF NOT EXISTS contratos (id INTEGER PRIMARY KEY AUTOINCREMENT, nome_arquivo TEXT);
  CREATE TABLE IF NOT EXISTS compromissos (id INTEGER PRIMARY KEY AUTOINCREMENT, contrato_id INTEGER, descricao TEXT, data_vencimento TEXT, valor REAL);
`);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
const upload = multer({ storage: multer.memoryStorage() });

// ROTA GET - LISTAR
app.get("/compromissos", (req, res) => {
  try {
    const query = `SELECT c.nome_arquivo, comp.descricao, comp.data_vencimento, comp.valor 
                   FROM compromissos comp JOIN contratos c ON comp.contrato_id = c.id
                   ORDER BY comp.id DESC`;
    const rows = db.prepare(query).all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ROTA POST - UPLOAD
app.post("/upload", upload.single("meuPdf"), async (req, res) => {
  try {
    if (!req.file) throw new Error("Arquivo não recebido pelo servidor.");

    const pdfBase64 = req.file.buffer.toString("base64");
    const prompt = `Analise este PDF e extraia compromissos/datas. 
    Retorne APENAS um array JSON: [{"descricao": "string", "data_vencimento": "YYYY-MM-DD", "valor": 0.00}]`;

    const result = await model.generateContent([
      { inlineData: { data: pdfBase64, mimeType: "application/pdf" } },
      prompt,
    ]);

    const response = await result.response;
    let textoLimpo = response
      .text()
      .replace(/```json|```/g, "")
      .trim();
    const compromissos = JSON.parse(textoLimpo);

    const info = db
      .prepare("INSERT INTO contratos (nome_arquivo) VALUES (?)")
      .run(req.file.originalname);
    const contratoId = info.lastInsertRowid;

    const insertComp = db.prepare(
      "INSERT INTO compromissos (contrato_id, descricao, data_vencimento, valor) VALUES (?, ?, ?, ?)",
    );
    const transacao = db.transaction((dados) => {
      for (const item of dados) {
        insertComp.run(
          contratoId,
          item.descricao,
          item.data_vencimento,
          item.valor || 0,
        );
      }
    });
    transacao(compromissos);

    res.json({ status: "Sucesso", total: compromissos.length });
  } catch (error) {
    console.error("❌ ERRO NO SERVIDOR:", error.message);
    res.status(500).json({ erro: error.message });
  }
});

app.listen(3000, () =>
  console.log("🚀 Servidor rodando em http://localhost:3000"),
);
