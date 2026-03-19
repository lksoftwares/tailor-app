const { where } = require("sequelize");
const { User } = require("../models/index");
const dotenv = require("dotenv");
dotenv.config();
const fs = require("fs");
const path = require("path");
const config = require("../config");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");

console.log(config.MY_VALUE);

// console.log(process.env.MY_VALUE);

exports.getAllUsers = async (req, res) => {
  console.log('hello')
  try {
    const user = await User.findAll({});
    console.log("users fetched successfully");
    res.status(200).json(user);
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

exports.createUser = async (req, res) => {
  const { name, password, email, phoneNo, image, active } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await User.create({
      name: name,
      password: hashedPassword,
      phoneNo: phoneNo,
      email: email,
      image: image,
      active: active
    });

    console.log("user created successfully");

    res.status(200).json({ message: 'user created successfully' });
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.update({ name: 'Riyaaa' },
      { where: { id: id } }
    );

    console.log("user created successfully");

    res.status(200).json({ message: 'user updated successfully' });
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.destroy({
      where: { id: id }
    });

    console.log("user deleted successfully");

    res.status(200).json({ message: 'user deleted successfully' });
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

exports.changeEnv = (req, res) => {
  // const value = req.params.value;
  // const env = process.env.NODE_ENV || "development"; 
  // const envPath = path.join(__dirname, `../.env.${env}`);
  // console.log('env file path: ', envPath)
  // let envFile = fs.readFileSync(envPath, "utf8");
  // envFile = envFile.replace(/MY_VALUE=.*/g, `MY_VALUE=${value}`);

  // fs.writeFileSync(envPath, envFile);

  // dotenv.config({ path: envPath, override: true });

  // console.log("ENV:", env);
  // console.log("New Value:", value);
  // console.log("env:", process.env.MY_VALUE);

  // res.json({ message: `Env value updated in .env.${env}` });

  try {
    const value = req.params.value;

    const configPath = path.join(__dirname, "../config.js");

    let configFile = fs.readFileSync(configPath, "utf8");

    configFile = configFile.replace(/MY_VALUE:\s*".*?"/, `MY_VALUE: "${value}"`);

    fs.writeFileSync(configPath, configFile);

    console.log("New Value:", value);

    res.json({
      message: "Config value updated",
      value: value
    });

  } catch (error) {
    console.error("Error updating config value:", error);

    res.status(500).json({
      message: "Failed to update config value",
      error: error.message
    });
  }
};

exports.postLogin = async (req, res) => {
  try {

    const body = req.body || {};
    const password = body.password;

    const email_phone = body.email_phone


    if (!email_phone) {
      return res.status(400).json({
        message: "Email or Phone number is required"
      });
    }

    if (!password) {
      return res.status(400).json({
        message: "Password is required"
      });
    }

    let user;

    if (email_phone) {
      user = await User.findOne({
        where: {
          [Op.or]: {
            email: email_phone,
            phoneNo: email_phone,
          },
        }
      });
    }

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    if (user.logout_all_stations) {
      await user.update({
        logout_all_stations: false
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        image: user.image,
        name: user.name
      },
      process.env.JWT_SECRET || "secretKey",
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phoneNo: user.phoneNo,
        image: user.image
      }
    });

  } catch (error) {
    console.log("Login Error:", error);
    res.status(500).json({
      error: error.message
    });
  }
};

exports.logoutFromAllStations = async (req, res) => {
  try {

    const user = await User.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    await user.update({
      logout_all_stations: true
    });

    return res.status(200).json({
      success: true,
      message: "Logged out from all devices"
    });

  } catch (error) {
    console.error("Error updating logout flag:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};

exports.postLogout = async (req, res) => {
  try {

    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    await user.update({
      logout_all_stations: true
    });

    return res.status(200).json({
      message: "Logout successful"
    });

  } catch (error) {
    console.log("Logout Error:", error);

    return res.status(500).json({
      error: error.message
    });
  }
};