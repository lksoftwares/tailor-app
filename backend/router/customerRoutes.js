const express = require('express')
const router = express.Router();
const customerController = require('../controller/customerController')
const {authMiddleware} = require('../middleware/authMiddleware')

router.get('/customers',authMiddleware,  customerController.getAllCustomers)
router.post('/customer', authMiddleware, customerController.createCustomer)
router.put('/customer/:id', authMiddleware, customerController.updateCustomer)
router.delete('/customer/:id',authMiddleware,  customerController.deleteCustomer)

module.exports = router;