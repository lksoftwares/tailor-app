const express = require('express')
const router = express.Router();
const menuController = require('../controller/menuController')
const {authMiddleware} = require('../middleware/authMiddleware')

router.get('/menus', authMiddleware, menuController.getMenuItems)

module.exports = router;