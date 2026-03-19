const express = require('express')
const router = express.Router();
const userController = require('../controller/userController')
const {authMiddleware} = require('../middleware/authMiddleware')

router.get('/users',authMiddleware, userController.getAllUsers)
router.post('/user', authMiddleware, userController.createUser)
router.put('/user/:id',authMiddleware,  userController.updateUser)
router.delete('/user/:id',authMiddleware, userController.deleteUser)

// router.post('/test/:value', userController.changeEnv)

router.post('/login', userController.postLogin)
router.post('/logoutAll', authMiddleware, userController.logoutFromAllStations)
router.post("/logout", authMiddleware, userController.postLogout);

module.exports = router;