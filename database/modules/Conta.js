
import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';

export const Conta = sequelize.define('Conta', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  numero_conta: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true
  },

  saldo: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
    defaultValue: 0.00
  },

  status: {
    type: DataTypes.ENUM('ativa', 'bloqueada', 'encerrada'),
    allowNull: false,
    defaultValue: 'ativa'
  },

  criado_em: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }

}, {
  tableName: 'contas',
  timestamps: false
});
