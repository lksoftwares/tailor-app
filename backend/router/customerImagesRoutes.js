const express = require('express')
const router = express.Router();
const customerImagesController = require('../controller/customerImagesController')
const {authMiddleware} = require('../middleware/authMiddleware')

router.get('/customerImages',authMiddleware, customerImagesController.getAllCustomerImages)
router.get('/customerImages/:customerId',authMiddleware,  customerImagesController.getCustomerImagesForCustomer)
router.post('/customerImage', authMiddleware, customerImagesController.createCustomerImage)
// router.put('/customerImage/:customerId', customerImagesController.updateCustomerImage)
router.delete('/customerImage/:id', authMiddleware, customerImagesController.deleteCustomerImage)
router.get('/customerWithImages', authMiddleware, customerImagesController.getAllCustomersWithImages)

module.exports = router;