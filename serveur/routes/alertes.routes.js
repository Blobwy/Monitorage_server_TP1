const express = require('express');
const router = express.Router();
const alertes = require('../data/alertes'); // Import données

// GET /api/alertes
router.get('/', (req, res) => {
    const { niveau } = req.query; // Récupère le niveau de gravité s'il est fourni en query paramètre

    // Si un niveau est fourni, on filtre
    if (niveau) {
        // Validation, niveau autorisé?
        const niveauxAutorises = ['info', 'avertissement', 'critique'];
        if (!niveauxAutorises.includes(niveau)) {
            return res.status(400).json({ message: "Le niveau fourni est invalide." });
        }

        const alertesFiltrees = alertes.filter(a => a.niveau === niveau);
        return res.json(alertesFiltrees);
    }

    // Sinon, on envoie tout
    res.json(alertes);
});

// GET /api/alertes/:id
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id); // On récupère l'ID dans l'URL

    // Validation : l'ID doit être un nombre positif
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ message: "L'identifiant doit être un entier positif." });
    }

    // Recherche de l'alerte
    const alerte = alertes.find(a => a.id === id);


    if (!alerte) {
        return res.status(404).json({ message: "Alerte introuvable." });
    }

    res.json(alerte);
});

// POST /api/alertes - Créer une nouvelle alerte
router.post('/', (req, res) => {
    const { source, type, niveau, message } = req.body;

    // 1. Validation des champs obligatoires
    if (!source || !type || !niveau || !message) {
        console.error("Échec POST : Champs manquants");
        return res.status(400).json({ message: "Tous les champs (source, type, niveau, message) sont obligatoires." });
    }

    // 2. Validation du niveau autorisé
    const niveauxAutorises = ['info', 'avertissement', 'critique'];
    if (!niveauxAutorises.includes(niveau)) {
        console.error(`Échec POST : Niveau invalide (${niveau})`);
        return res.status(400).json({ message: "Le niveau doit être info, avertissement ou critique." });
    }

    // 3. Création de l'objet alerte (Le serveur génère ID, date et resolue)
    const nouvelleAlerte = {
        id: alertes.length > 0 ? Math.max(...alertes.map(a => a.id)) + 1 : 1, // ID auto-incrémenté
        source: source,
        type: type,
        niveau: niveau,
        message: message,
        horodatage: new Date().toISOString(), // Format ISO 8601
        resolue: false // Toujours false au départ
    };

    // 4. Ajout au tableau en mémoire
    alertes.push(nouvelleAlerte);
    console.log("Nouvelle alerte créée :", nouvelleAlerte);

    // 5. Réponse 201 Created avec l'objet complet
    res.status(201).json(nouvelleAlerte);
});

// PATCH /api/alertes/:id/resolue
router.patch('/:id/resolue', (req, res) => {
    const id = parseInt(req.params.id);
    const alerte = alertes.find(a => a.id === id);

    if (!alerte) {
        console.log(`[ERREUR] Tentative de résolution : Alerte ${id} introuvable.`); // Affiche l'erreur en console
        return res.status(404).json({ message: "Alerte introuvable." });
    }

    if (alerte.resolue) {
        console.log(`[AVERTISSEMENT] Alerte ${id} est déjà résolue.`); // Log de l'état
        return res.status(400).json({ message: "L'alerte est déjà résolue." });
    }

    alerte.resolue = true;
    
    // LOG REQUIS : Affiche l'action dans la console
    console.log(`[ACTION] Alerte ${id} marquée comme RÉSOLUE. Source: ${alerte.source}`); 
    
    res.json(alerte);
});

// DELETE /api/alertes/:id
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = alertes.findIndex(a => a.id === id);

    if (index === -1) {
        console.log(`[ERREUR] Tentative de suppression : Alerte ${id} introuvable.`);
        return res.status(404).json({ message: "Alerte introuvable." });
    }

    const alerteSupprimee = alertes[index]; // On récupère l'info avant de supprimer pour le log
    alertes.splice(index, 1);

    // LOG REQUIS : Affiche l'action dans la console
    console.log(`[ACTION] Alerte ${id} SUPPRIMÉE. Source: ${alerteSupprimee.source}`);

    res.json({ message: "Alerte supprimée avec succès.", id: id });
});
module.exports = router;