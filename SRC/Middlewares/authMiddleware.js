const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || 'segredo_padrao';
const AUTH_USER = process.env.AUTH_USER;
const AUTH_PASSWORD = process.env.AUTH_PASSWORD;

const gerarToken = (email, password) => {
  return crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${email}:${password}`)
    .digest('hex');
};

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      sucesso: false,
      mensagem: 'Token não fornecido.'
    });
  }

  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  const expectedToken = AUTH_USER && AUTH_PASSWORD ? gerarToken(AUTH_USER, AUTH_PASSWORD) : null;

  if (!expectedToken || token !== expectedToken) {
    return res.status(403).json({
      sucesso: false,
      mensagem: 'Token inválido.'
    });
  }

  next();
};

module.exports = authMiddleware;
