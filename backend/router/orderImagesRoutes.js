const express = require("express");
const router = express.Router();
const orderTxnImagesController = require("../controller/orderImagesController");
const {authMiddleware} = require('../middleware/authMiddleware')

router.get("/orderImages",authMiddleware, orderTxnImagesController.getAllOrderTxnImages);
router.get("/orderImage/:orderId",authMiddleware, orderTxnImagesController.getImagesForOrder);
router.post("/orderImages",authMiddleware, orderTxnImagesController.createOrderTxnImage);
router.delete("/orderImage/:id",authMiddleware, orderTxnImagesController.deleteOrderTxnImage);
router.get('/orderWithImages',authMiddleware,  orderTxnImagesController.getAllOrdersWithImages)

module.exports = router;