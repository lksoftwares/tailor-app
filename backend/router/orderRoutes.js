const express = require("express");
const router = express.Router();
const orderController = require("../controller/orderController");
const {authMiddleware} = require('../middleware/authMiddleware')

router.get("/orders",authMiddleware,  orderController.getAllOrders);
router.get("/order/:id",authMiddleware,  orderController.getOrderById);
router.post("/order", authMiddleware, orderController.createOrder);
router.put("/order/:id", authMiddleware, orderController.updateOrder);
router.delete("/order/:id",authMiddleware, orderController.deleteOrder);

module.exports = router;