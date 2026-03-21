const express = require('express')
const router = express.Router();
const backupRestoreController = require('../controller/backupRestoreController')

router.get('/backup', backupRestoreController.backupData)
router.post('/restore', backupRestoreController.restoreData);

module.exports = router;