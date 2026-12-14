import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Sequelize } from 'sequelize';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, '../.env')
});

const required = ['DB_NAME', 'DB_USER', 'DB_PASSWORD', 'DB_HOST',];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  throw new Error(`Variáveis de ambiente ausentes: ${missing.join(', ')}`);
}

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    dialect: 'mysql',

    // Mostra as queries SQL no console quando DB_LOGGING=true
    logging: process.env.DB_LOGGING === 'true' ? console.log : false,

    // SSL para bancos em nuvem (Railway, Render, Neon, etc.)
    dialectOptions: 
    { ssl: { minVersion: 'TLSv1.2',
     rejectUnauthorized: true 
    } },

    pool: {
      max: Number(process.env.DB_POOL_MAX) || 10,
      min: 0,
      acquire: 30000, // tempo máximo para obter uma conexão (ms)
      idle: 10000, // tempo ocioso antes de liberar a conexão (ms)
    },

    define: {
      underscored: true, // createdAt -> created_at
      timestamps: true,
    },
  }
);

export async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log('Conectado ao PostgreSQL');
  } catch (error) {
    console.error('Falha ao conectar no banco:', error.message);
    process.exit(1);
  }
}

export async function closeDB() {
  await sequelize.close();
  console.log('Conexão com o banco encerrada');
}