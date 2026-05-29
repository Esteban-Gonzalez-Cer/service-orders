import { Sequelize } from 'sequelize'

const db = new Sequelize('producto', 'producto', '123', {
  host: '10.86.248.64',
  port: 5432,
  dialect: 'postgres',
  logging: false
})


export default db