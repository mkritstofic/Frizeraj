const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serviraj frontend folder
app.use(express.static(path.join(__dirname, '../frontend')));

// ---- CRUD OPERACIJE ----

// READ - Dohvati sve termine
app.get('/termini', (req, res) => {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'termini.json'), 'utf8'));
    res.json(data);
});

// CREATE - Dodaj novi termin
app.post('/dodaj', (req, res) => {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'termini.json'), 'utf8'));
    const noviTermin = { id: Date.now(), ...req.body };
    data.push(noviTermin);
    fs.writeFileSync(path.join(__dirname, 'termini.json'), JSON.stringify(data, null, 2));
    res.json({ message: 'Termin dodan', termin: noviTermin });
});

// DELETE - Obriši termin po ID-u
app.get('/obrisi/:id', (req, res) => {
    let data = JSON.parse(fs.readFileSync(path.join(__dirname, 'termini.json'), 'utf8'));
    data = data.filter(t => t.id != req.params.id);
    fs.writeFileSync(path.join(__dirname, 'termini.json'), JSON.stringify(data, null, 2));
    res.json({ message: 'Termin obrisan' });
});

// UPDATE - Uredi termin po ID-u
app.post('/uredi/:id', (req, res) => {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'termini.json'), 'utf8'));
    const index = data.findIndex(t => t.id == req.params.id);
    if (index !== -1) {
        data[index] = { id: data[index].id, ...req.body };
        fs.writeFileSync(path.join(__dirname, 'termini.json'), JSON.stringify(data, null, 2));
        res.json({ message: 'Termin uređen' });
    } else {
        res.status(404).json({ message: 'Termin ne postoji' });
    }
});

// Pokreni server
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server radi na http://localhost:${PORT}`);
});
