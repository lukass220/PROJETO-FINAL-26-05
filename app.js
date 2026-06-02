require('dotenv').config();

const express = require('express');
const path = require('path');
const { logMiddleware, errorMiddleware } = require('./SRC/Middlewares/Middleware');
const authMiddleware = require('./SRC/Middlewares/authMiddleware');
const authRoutes = require('./SRC/Routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ======================================================
// MIDDLEWARES
// ======================================================

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(logMiddleware);

// ======================================================
// ROTAS
// ======================================================

const routes = require('./SRC/Routes/buscaRoutes');

app.use('/auth', authRoutes);
app.use('/busca', routes);

// ======================================================
// PÁGINAS
// ======================================================

app.get('/Home', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/Pages', 'Home.html'));
});

app.get('/index', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/Pages', 'index.html'));
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/Pages', 'Home.html'));
});

// ======================================================
// MIDDLEWARE DE TRATAMENTO DE ERRO
// ======================================================

app.use(errorMiddleware);

// ======================================================
// SERVIDOR
// ======================================================

app.listen(PORT, () => {

    console.log('='.repeat(50));
    console.log('🚀 Servidor rodando!');
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`💾 Banco: PostgreSQL (${process.env.DB_NAME})`);
    console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
    console.log('='.repeat(50));

});