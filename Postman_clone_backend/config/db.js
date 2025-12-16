const { Sequelize } = require('sequelize');
require('dotenv').config();

const env = process.env.NODE_ENV || 'development';
console.log(`Current environment is: ${env}`);

let sequelize;
if (env === 'test') {
  sequelize = new Sequelize({
    storage: ':memory:',
    dialect: 'sqlite',
    logging: false
  });
} else {
  sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: console.log
  });
}

async function initializeDb() {
  try {
    await sequelize.authenticate();
    console.log('✅ DB connected successfully');
  } catch (error) {
    console.error('❌ DB connection error:', error);
  }

  try {
    if (env !== 'test') {
      await sequelize.sync();
      console.log('✅ Database synced with models successfully');
    } else {
      console.log('Skipping MySQL sync for test environment');
    }
  } catch (error) {
    console.log('Database sync error:', error);
  }
}

initializeDb();

module.exports = sequelize;