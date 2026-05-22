import User from './user.js';
import sequelize from '../database/database.js'
import Berles from './berles.js';

const db = {};

/* Import your models and write here. 
For example User: */
db.User = User;
db.Berles = Berles;

// await sequelize.sync({ alter: true })

/*
Write the relationships between the models here.
*/

export default db;
