const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', authRoutes);

// Cadastro
app.post('/cadastro', (req, res) => {
    const { nome, usuario, senha } = req.body;

    const sql = "INSERT INTO usuarios (nome, usuario, senha) VALUES (?, ?, ?)";
    db.query(sql, [nome, usuario, senha], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        return res.json({ message: 'Usuário cadastrado!' });
    });
});

// Login
app.post('/login', (req, res) => {
    const { usuario, senha } = req.body;

    const sql = "SELECT * FROM usuarios WHERE usuario = ? AND senha = ?";
    db.query(sql, [usuario, senha], (err, results) => {
        if (err) return res.status(500).json({ error: err });

        if (results.length > 0) {
            return res.json({ message: 'Login OK!', user: results[0] });
        } else {
            return res.status(401).json({ error: 'Usuário ou senha incorretos' });
        }
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
