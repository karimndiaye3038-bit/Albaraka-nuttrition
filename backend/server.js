const express = require("express");
const cors = require("cors");

const app = express();

// autoriser communication avec ton frontend
app.use(cors());

// permettre de lire JSON
app.use(express.json());

// route test
app.get("/", (req, res) => {
  res.send("Serveur fonctionne 🚀");
});

// route commande
app.post("/commande", (req, res) => {
  const data = req.body;

  console.log("Commande reçue :", data);

  res.json({ message: "Commande enregistrée" });
});

// route contact
app.post("/contact", (req, res) => {
  const data = req.body;

  console.log("Message reçu :", data);

  res.json({ message: "Message envoyé" });
});

// lancer serveur
app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});