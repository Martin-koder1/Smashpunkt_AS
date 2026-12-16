// Importerer nødvendige moduler og setter opp Express-applikasjonen
const express = require('express');
const app = express();
const bodyParser = require('body-parser')
app.set('view engine', 'ejs');

// Importerer funksjoner fra database-modulen
const { createConnection } = require("./database/database");
const { insertIntoClientDatabase } = require("./database/services");

// Middleware for å håndtere URL-kodede data og JSON-data
app.use(bodyParser.urlencoded({extended: true }));
app.use(bodyParser.json());

// Setter opp statiske filer fra 'public'-mappen
app.use(express.static('public'))

// Ruter for forskjellige sider i applikasjonen
app.get('/', (req, res) => {
  res.render('index', { title: 'Hjemmeside' });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'Om oss' });
});

app.get('/games', (req, res) => {
  res.render('games', { title: 'Våre Spill' });
});

app.get('/registrering', async (req, res) => {
  res.render('registrering', { title: 'Kontakt Oss' });
});


//Registrerings funksjon som tar inn data fra registrerings siden og sender det til databasen.
app.post("/registrering", async (req, res) => {
  const connection = await createConnection();
  const clientData = req.body;
  await insertIntoClientDatabase(connection, clientData);

  res.redirect("/");
});

// Starter serveren på port 3000 og logger en melding når den er klar
const port = 3000
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})