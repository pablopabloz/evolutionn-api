const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// rota teste
app.get("/", (req, res) => {
  res.send("Evolution rodando com sucesso 🚀");
});

// webhook (WhatsApp vai mandar msg aqui depois)
app.post("/webhook", (req, res) => {
  console.log("📩 Mensagem recebida:");
  console.log(req.body);

  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
