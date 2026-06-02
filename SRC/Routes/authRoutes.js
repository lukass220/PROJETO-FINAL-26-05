const express = require('express');
const router = express.Router();

const AuthController = require('../Controllers/authController');
const authMiddleware = require('../Middlewares/authMiddleware');

router.post('/login', AuthController.login);
router.get('/validate', authMiddleware, AuthController.validarToken);

module.exports = router;
