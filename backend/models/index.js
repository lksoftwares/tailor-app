'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
// const config = require(__dirname + '/../config/config.js')[env];
const config = require(path.resolve(process.cwd(), "config/config.js"))[env];
const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

let modelsPath;


if (__dirname.includes("models")) {
  modelsPath = __dirname;
} else {
  modelsPath = path.join(__dirname, "models");
}

// const modelsPath = path.join(__dirname, "models");

fs.readdirSync(modelsPath)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== 'index.js' &&
      file.endsWith('.js')
    );
  })
  .forEach(file => {
    const modelModule = require(path.join(modelsPath, file));
    const modelFactory = modelModule.default || modelModule;

    if (typeof modelFactory !== "function") {
      console.warn(`Skipping file ${file}, not a model`);
      return;
    }

    const model = modelFactory(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

console.log("Loaded models:", Object.keys(db));

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;