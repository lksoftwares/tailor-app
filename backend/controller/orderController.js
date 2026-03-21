const { Order_txn, Order_txn_images, Customers } = require("../models/index");
const formidable = require("formidable");
const fs = require("fs");
const config = require("../config");
const { saveOrderTxnImages, updateOrderTxnImages } = require('./orderImagesController')

const path = require("path");
const dotenv = require("dotenv");

const env = process.env.NODE_ENV || "development";

dotenv.config({
  path: path.resolve(__dirname, `../.env.${env}`)
});

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order_txn.findAll({
       include: [
        {
          model: Customers,    
          as: "customer",        
          attributes: ["customerId", "name"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      message: "Orders fetched successfully",
      data: orders,
    });
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getOrderById = async (req, res) => {
  const { id } = req.params;

  try {
    const order = await Order_txn.findByPk(id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json(order);
  } catch (err) {
    console.error("Error fetching order:", err);
    res.status(500).json({ error: err.message });
  }
};


// exports.createOrder = async (req, res) => {
//   const {
//     bookingDate,
//     orderNo,
//     trialDate,
//     deliveryDate,
//     deliveredAt,
//     status,
//   } = req.body;

//   try {

//     const order = await Order_txn.create({
//       bookingDate,
//       orderNo,
//       trialDate,
//       deliveryDate,
//       deliveredAt,
//       status,
//     });

//     res.status(201).json({
//       message: "Order created successfully",
//       data: order,
//     });

//   } catch (err) {
//     console.error("Error creating order:", err);
//     res.status(500).json({ error: err.message });
//   }
// };


exports.createOrder = async (req, res) => {

//   const form = new formidable.IncomingForm({
//     multiples: true,
//     uploadDir: path.join(__dirname, config.DIRECTORY_PATH, "orderTxn"),
//     keepExtensions: true
//   });

  //  const orderDir = path.join(__dirname, `${config.DIRECTORY_PATH}/orderTxn${process.env.FIN_YEAR}`);

  const orderDir = path.join(
  process.cwd(),
  config.DIRECTORY_PATH,
  `orderTxn${process.env.FIN_YEAR}`
);

   console.log('orderDir', orderDir)
 
  if (!fs.existsSync(orderDir)) {
    fs.mkdirSync(orderDir, { recursive: true });
  }

  const form = new formidable.IncomingForm({
    multiples: true,
    uploadDir: orderDir,
    keepExtensions: true
  });

  form.parse(req, async (err, fields, files) => {

    if (err) {
      console.error("Form parse error:", err);
      return res.status(500).json({ error: err.message });
    }
    
     const userId = req.user?.id;

     console.log('userId in auht ', userId)

    const bookingDate = Array.isArray(fields.bookingDate) ? fields.bookingDate[0] : fields.bookingDate;
    const orderNo = Array.isArray(fields.orderNo) ? parseInt(fields.orderNo[0]) : parseInt(fields.orderNo);
    const trialDate = Array.isArray(fields.trialDate) ? fields.trialDate[0] : fields.trialDate;
    const deliveryDate = Array.isArray(fields.deliveryDate) ? fields.deliveryDate[0] : fields.deliveryDate;
    const deliveredAt = Array.isArray(fields.deliveredAt) ? fields.deliveredAt[0] : fields.deliveredAt;
    const status = Array.isArray(fields.status) ? fields.status[0] : fields.status;
    const remarks = Array.isArray(fields.remarks) ? fields.remarks[0] : fields.remarks;
    const customerId = Array.isArray(fields.customerId)
  ? fields.customerId[0]
  : fields.customerId;

    try {
 
      const order = await Order_txn.create({
        bookingDate,
        orderNo,
        trialDate: trialDate || null,
        deliveryDate,
        deliveredAt: deliveredAt || null,
        status: status || "pending",
        remarks: remarks,
        customerId,
        userId   
      });

      console.log("Order created:", order.id);

      
      const images = await saveOrderTxnImages(order.id, files);

      res.status(201).json({
        message: "Order created successfully",
        order,
        images
      });

    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ error: error.message });
    }

  });
};

// exports.updateOrder = async (req, res) => {

//   const { id } = req.params;

//   const {
//     bookingDate,
//     orderNo,
//     trialDate,
//     deliveryDate,
//     deliveredAt,
//     status,
//   } = req.body;

//   try {

//     const [updatedRows] = await Order_txn.update(
//       {
//         bookingDate,
//         orderNo,
//         trialDate,
//         deliveryDate,
//         deliveredAt,
//         status,
//       },
//       {
//         where: { id },
//       }
//     );

//     if (updatedRows === 0) {
//       return res.status(404).json({
//         message: "Order not found",
//       });
//     }

//     const updatedOrder = await Order_txn.findByPk(id);

//     res.status(200).json({
//       message: "Order updated successfully",
//       data: updatedOrder,
//     });

//   } catch (err) {
//     console.error("Error updating order:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

exports.updateOrder = async (req, res) => {

    const { id } = req.params;

    const orderDir = path.join(
  process.cwd(),
  config.DIRECTORY_PATH,
  `orderTxn${process.env.FIN_YEAR}`
);

    const form = new formidable.IncomingForm({
        multiples: true,
        uploadDir:orderDir,
        keepExtensions: true
    });

    form.parse(req, async (err, fields, files) => {

        if (err) {
            console.error("Form parse error:", err);
            return res.status(500).json({ error: err.message });
        }

        console.log("FIELDS:", fields);
console.log("STATUS:", fields.status, typeof fields.status);

        try {
            const [updatedRows] = await Order_txn.update(
                {
                    bookingDate: fields.bookingDate || undefined,
                    orderNo: fields.orderNo ? parseInt(fields.orderNo) : undefined,
                    trialDate: fields.trialDate || null,
                    deliveryDate: fields.deliveryDate || undefined,
                    deliveredAt: fields.deliveredAt || null,
                    status: Array.isArray(fields.status) ? fields.status[0] : fields.status,
                    remarks: Array.isArray(fields.remarks) ? fields.remarks[0] : fields.remarks,
                     customerId: fields.customerId || undefined,
                },
                { where: { id } }
            );

            if (updatedRows === 0) {
                return res.status(404).json({ message: "Order not found" });
            }

            const updatedOrder = await Order_txn.findByPk(id);

            // Update order images
            const uploadedImages = await updateOrderTxnImages(id, fields, files);

            res.status(200).json({
                message: "Order updated successfully",
                order: updatedOrder,
                images: uploadedImages
            });

        } catch (error) {
            console.error("Error updating order:", error);
            res.status(500).json({ error: error.message });
        }

    });

};

exports.deleteOrder = async (req, res) => {

  const { id } = req.params;
  try {
    const deleted = await Order_txn.destroy({
      where: { id },
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json({
      message: "Order deleted successfully",
    });

  } catch (err) {
    console.error("Error deleting order:", err);
    res.status(500).json({ error: err.message });
  }
};