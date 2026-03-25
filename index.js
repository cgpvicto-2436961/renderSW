
// Importer le module express
import express from 'express';
import router from './src/routes/pokemons.route.js';
// Le fichier qui contient la documentation au format JSON, ajustez selon votre projet
import fs from 'fs';
const swaggerDocument = JSON.parse(fs.readFileSync('./src/config/documentation.json', 'utf8'));
const app = express();
app.use(express.json());
// Options le l'interface, changez le titre "Demo API" pour le nom de votre projet 
const swaggerOptions = {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: "Demo API"
};
const PORT = 3000;
app.get('/', (req, res) => {
    res.send("<h1>Mon premier serveur web sur express !</h1>");
});
// Routes
// La route à utiliser pour accéder au rendu visuel de la documentation

app.use("/api/pokemons", router)
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});