
import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';

export const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  nome: {
    type: DataTypes.STRING(120),
    allowNull: false
  },

  email: {
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },

  cpf: {
    type: DataTypes.STRING(11),
    allowNull: false,
    unique: true
  },

  senha_hash: {
    type: DataTypes.STRING(255),
    allowNull: false
  },

  criado_em: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }

}, {
  tableName: 'usuarios',
  timestamps: false
});
