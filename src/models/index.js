import { DataTypes, Sequelize } from 'sequelize';
import dbConfig from '../config/configdb.js';
import userModel from './user.js';

const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];

const sequelize = new Sequelize(config.database, config.username, config.password, config);

const db = {
  sequelize,
  Sequelize
};

db.user = userModel(sequelize, DataTypes);

export default db;
