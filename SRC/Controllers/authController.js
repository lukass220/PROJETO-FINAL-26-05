const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || 'segredo_padrao';

const gerarToken = (email, password) => {
  return crypto
    .createHmac('sha256', JWT_SECRET)
    .update(`${email}:${password}`)
    .digest('hex');
};

function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'E-mail e senha são obrigatórios.'
    });
  }

  if (email !== process.env.AUTH_USER || password !== process.env.AUTH_PASSWORD) {
    return res.status(401).json({
      sucesso: false,
      mensagem: 'E-mail ou senha incorretos.'
    });
  }

  const token = gerarToken(email, password);

  return res.status(200).json({
    sucesso: true,
    mensagem: 'Login bem-sucedido.',
    token
  });
}

function validarToken(req, res) {
  return res.status(200).json({
    sucesso: true,
    mensagem: 'Token válido.'
  });
}

module.exports = {
  login,
  validarToken,
  gerarToken
};
