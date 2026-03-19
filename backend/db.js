const { Pool } = require('pg');
require('dotenv').config(); 

const poolConfig = {
  user: process.env.PG_USER,
  host: process.env.PG_HOST || 'localhost',
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT || 5432,
};

const pool = new Pool(poolConfig);

pool.on('error', (err, client) => {
  console.error('Idle client error', err.message, err.stack);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  connect: () => pool.connect(),
};
