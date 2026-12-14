
import { DataTypes } from 'sequelize';
import { sequelize } from '../database.js';

export const Transferencia = sequelize.define('Transferencia', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  conta_origem_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  conta_destino_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  valor: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
    validate: {
      min: 0.01
    }
  },

  descricao: {
    type: DataTypes.STRING(255),
    allowNull: true
  },

  status: {
    type: DataTypes.ENUM(
      'pendente',
      'concluida',
      'cancelada',
      'falhou'
    ),
    allowNull: false,
    defaultValue: 'pendente'
  },

  criado_em: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }

}, {
  tableName: 'transferencias',
  timestamps: false
});
