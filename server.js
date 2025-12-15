const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.resolve(__dirname)));

const db = {
  clientes: path.join(__dirname, 'clientes.json'),
  produtos: path.join(__dirname, 'produtos.json'),
  pedidos: path.join(__dirname, 'pedidos.json')
};

function read(file) {
  if (!fs.existsSync(file)) fs.writeFileSync(file, '[]');
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function write(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

app.get('/api/clientes', (req, res) => res.json(read(db.clientes)));
app.post('/api/clientes', (req, res) => {
  const clientes = read(db.clientes);
  clientes.push({ id: clientes.length + 1, ...req.body });
  write(db.clientes, clientes);
  res.json({ ok: true });
});

app.get('/api/produtos', (req, res) => res.json(read(db.produtos)));
app.post('/api/produtos', (req, res) => {
  const produtos = read(db.produtos);
  produtos.push({ id: produtos.length + 1, ...req.body });
  write(db.produtos, produtos);
  res.json({ ok: true });
});

app.get('/api/pedidos', (req, res) => res.json(read(db.pedidos)));
app.post('/api/pedidos', (req, res) => {
  const pedidos = read(db.pedidos);
  pedidos.push({ id: pedidos.length + 1, ...req.body });
  write(db.pedidos, pedidos);
  res.json({ ok: true });
});

app.post('/api/reset', (req, res) => {
  write(db.clientes, []);
  write(db.produtos, []);
  write(db.pedidos, []);
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
