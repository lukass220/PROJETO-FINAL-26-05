// Entrypoint root que inicia o servidor definido em hdpa/app.js
try {
  require('./hdpa/app');
} catch (err) {
  console.error('Erro ao iniciar o servidor a partir de hdpa/app.js');
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
}
