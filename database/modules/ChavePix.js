
import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';

export const ChavePix = sequelize.define('ChavePix', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  conta_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  tipo: {
    type: DataTypes.ENUM(
      'cpf',
      'email',
      'telefone',
      'aleatoria'
    ),
    allowNull: false
  },

  chave: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },

  criada_em: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }

}, {
  tableName: 'chaves_pix',
  timestamps: false
});
