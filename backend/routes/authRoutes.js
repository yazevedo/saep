const express = require('express');
const router = express.Router();
const db = require('../config/db');

// ROTA DE LOGIN
router.post('/login', (req, res) => {
    const { usuario, senha } = req.body;

    const sql = 'SELECT * FROM usuarios WHERE usuario = ? AND senha = ?';
    db.query(sql, [usuario, senha], (err, result) => {
        if (err) return res.status(500).json({ erro: err });

        if (result.length > 0) {
            res.json({ mensagem: 'Login efetuado!', usuario: result[0] });
        } else {
            res.status(401).json({ mensagem: 'Usuário ou senha inválidos!' });
        }
    });
});

// ROTA DE CADASTRO
router.post('/cadastrar', (req, res) => {
    const { nome, usuario, senha } = req.body;

    const sql = 'INSERT INTO usuarios (nome, usuario, senha) VALUES (?, ?, ?)';
    db.query(sql, [nome, usuario, senha], (err) => {
        if (err) return res.status(500).json({ erro: err });

        res.json({ mensagem: 'Usuário cadastrado com sucesso!' });
    });
});

module.exports = router;
