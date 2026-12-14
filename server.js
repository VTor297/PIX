import app from './app.js';
import { connectDB, closeDB } from './database/database.js';
import { sequelize } from './database/database.js';
import { initModels } from './database/modules/Index.js';

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Inicia a conexão com o banco
    await connectDB();

    console.log('Banco conectado!');

    // Gera as tabelas e associações
    initModels();
    await sequelize.sync();

    console.log('Tabelas sincronizadas!');

    // Inicia o servidor
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });

  } catch (error) {
    console.error('Erro ao iniciar servidor:', error);

    await closeDB();
    process.exit(1);
  }
}

startServer();


