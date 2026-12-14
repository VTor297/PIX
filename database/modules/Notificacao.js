
import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';

export const Notificacao = sequelize.define('Notificacao', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  titulo: {
    type: DataTypes.STRING(120),
    allowNull: false
  },

  mensagem: {
    type: DataTypes.TEXT,
    allowNull: false
  },

  lida: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },

  criado_em: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }

}, {
  tableName: 'notificacoes',
  timestamps: false
});
