const alertes = [
  {
    id: 1,
    source: "Serveur web-01",
    type: "cpu",
    niveau: "critique",
    message: "Utilisation CPU à 95 %",
    horodatage: new Date().toISOString(),
    resolue: false
  },
  {
    id: 2,
    source: "Base de données SQL",
    type: "memoire",
    niveau: "avertissement",
    message: "Mémoire disponible inférieure à 10%",
    horodatage: new Date().toISOString(),
    resolue: false
  },
  {
    id: 3,
    source: "Pare-feu principal",
    type: "securite",
    niveau: "info",
    message: "Mise à jour logicielle effectuée",
    horodatage: new Date().toISOString(),
    resolue: true
  }
];

module.exports = alertes;