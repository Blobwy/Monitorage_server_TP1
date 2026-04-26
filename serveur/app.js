const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middlewares
app.use(cors()); // Autorise l'interface à parler à l'API
app.use(express.json()); // Permet de lire le JSON dans les requêtes POST

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Route de test
app.get('/', (req, res) => {
    res.send("Le serveur d'alertes est en ligne !");
});

// Router
app.use('/api/alertes', require('./routes/alertes.routes'));

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});