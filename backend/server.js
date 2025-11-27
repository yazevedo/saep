const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = 'segredo_super_secreto';

// Cadastro
app.post('/api/cadastro', async (req, res) => {
  const { nome, usuario, senha } = req.body;
  if (!nome || !usuario || !senha) return res.status(400).json({ erro: 'Preencha todos os campos.' });
  try {
    const hash = await bcrypt.hash(senha, 10);
    await db.execute('INSERT INTO usuarios (nome, usuario, senha) VALUES (?, ?, ?)', [nome, usuario, hash]);
    res.json({ sucesso: true });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao cadastrar.' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  const { usuario, senha } = req.body;
  if (!usuario || !senha) return res.status(400).json({ erro: 'Preencha todos os campos.' });
  try {
    const [rows] = await db.execute('SELECT * FROM usuarios WHERE usuario = ?', [usuario]);
    if (rows.length === 0) return res.status(401).json({ erro: 'Usuário ou senha inválidos.' });
    const user = rows[0];
    const match = await bcrypt.compare(senha, user.senha);
    if (!match) return res.status(401).json({ erro: 'Usuário ou senha inválidos.' });
    const token = jwt.sign({ id: user.id, usuario: user.usuario }, SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao fazer login.' });
  }
});

// Middleware de autenticação
function autenticar(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ erro: 'Token não enviado.' });
  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ erro: 'Token inválido.' });
  }
}

// Exemplo de rota protegida
app.get('/api/protegido', autenticar, (req, res) => {
  res.json({ mensagem: 'Acesso autorizado!', usuario: req.user.usuario });
});

app.listen(3001, () => console.log('API rodando na porta 3001'));
