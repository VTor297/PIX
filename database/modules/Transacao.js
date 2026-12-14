
import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';

export const Transacao = sequelize.define('Transacao', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  transferencia_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  tipo: {
    type: DataTypes.ENUM('debito', 'credito'),
    allowNull: false
  },

  valor: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false
  },

  criado_em: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }

}, {
  tableName: 'transacoes',
  timestamps: false
});
