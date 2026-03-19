const { User } = require("../models/index");
const path = require("path");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken"); 

const env = process.env.NODE_ENV || "development";

dotenv.config({
  path: path.resolve(__dirname, `../.env.${env}`)
});

exports.authMiddleware = async (req, res, next) => {
  try {

    const authHeader = req.headers.authorization;

   
    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

   
    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({ message: "Invalid token format" });
    }

    const token = parts[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

   
    if (user.logout_all_stations) {
      return res.status(401).json({
        message: "Please login again"
      });
    }

    req.user = user;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};