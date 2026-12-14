
import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';

export const Sessao = sequelize.define('Sessao', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  token_hash: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },

  expira_em: {
    type: DataTypes.DATE,
    allowNull: false
  }

}, {
  tableName: 'sessoes',
  timestamps: false
});
