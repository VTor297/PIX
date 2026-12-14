
import { Usuario } from './Usuario.js';
import { Conta } from './Conta.js';
import { ChavePix } from './ChavePix.js';
import { Transferencia } from './Transferencia.js';
import { Transacao } from './Transacao.js';
import { Sessao } from './Sessao.js';
import { Notificacao } from './Notificacao.js';

// Função para configurar os relacionamentos
export function initModels() {

  Usuario.hasMany(Conta, { foreignKey: 'usuario_id' });
  Conta.belongsTo(Usuario, { foreignKey: 'usuario_id' });

  Conta.hasMany(ChavePix, { foreignKey: 'conta_id' });
  ChavePix.belongsTo(Conta, { foreignKey: 'conta_id' });

  Conta.hasMany(Transferencia, {
    foreignKey: 'conta_origem_id',
    as: 'transferenciasEnviadas'
  });

  Conta.hasMany(Transferencia, {
    foreignKey: 'conta_destino_id',
    as: 'transferenciasRecebidas'
  });

  Transferencia.belongsTo(Conta, {
    foreignKey: 'conta_origem_id',
    as: 'origem'
  });

  Transferencia.belongsTo(Conta, {
    foreignKey: 'conta_destino_id',
    as: 'destino'
  });

  Transferencia.hasMany(Transacao, {
    foreignKey: 'transferencia_id'
  });

  Transacao.belongsTo(Transferencia, {
    foreignKey: 'transferencia_id'
  });

  Usuario.hasMany(Sessao, { foreignKey: 'usuario_id' });
  Sessao.belongsTo(Usuario, { foreignKey: 'usuario_id' });

  Usuario.hasMany(Notificacao, { foreignKey: 'usuario_id' });
  Notificacao.belongsTo(Usuario, { foreignKey: 'usuario_id' });

}

// Exporta todos os modelos juntos
export {
  Usuario,
  Conta,
  ChavePix,
  Transferencia,
  Transacao,
  Sessao,
  Notificacao
};

