const path = require("path");
const dotenv = require("dotenv");

const env = process.env.NODE_ENV || "development";

console.log('env path',process.env.NODE_ENV )
dotenv.config({
  path: path.resolve(__dirname, `../.env.${env}`)
});

module.exports = {
  development: {
    username: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
    database: process.env.PG_DATABASE,
    host: process.env.PG_HOST,
    dialect: process.env.DIALECT,
    port: process.env.PG_PORT,
    fin_year: process.env.FIN_YEAR,
    jwt_secret: process.env.JWT_SECRET
  },
  test: {
    username: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
    database: process.env.PG_DATABASE,
    host: process.env.PG_HOST,
    dialect: process.env.DIALECT,
    port: process.env.PG_PORT,
    fin_year: process.env.FIN_YEAR,
    jwt_secret: process.env.JWT_SECRET
  },
  production: {
    username: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
    database: process.env.PG_DATABASE,
    host: process.env.PG_HOST,
    dialect: process.env.DIALECT,
    port: process.env.PG_PORT,
    fin_year: process.env.FIN_YEAR,
    jwt_secret: process.env.JWT_SECRET
  }
};