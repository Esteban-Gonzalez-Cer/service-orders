import { DataTypes } from 'sequelize'
import db from '../config/db.js'

const Orden = db.define('orden', {
  id_orden: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    field: 'id_orden'
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'id_usuario'
  },
  fecha: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'fecha'
  },
  estado: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'estado'
  },
  total: {
    type: DataTypes.FLOAT,
    allowNull: false,
    field: 'total'
  }
}, {
  freezeTableName: true,
  timestamps: false
})

export default Orden