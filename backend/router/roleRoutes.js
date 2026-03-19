const express = require('express')
const router = express.Router();
const roleController = require('../controller/roleController')
const {authMiddleware} = require('../middleware/authMiddleware')

router.get('/roles', authMiddleware, roleController.getAllRoles)
router.post('/role',authMiddleware,  roleController.createRole)
router.put('/role/:id',authMiddleware,  roleController.updateRole)
router.delete('/role/:id',authMiddleware,  roleController.deleteRole)

module.exports = router;