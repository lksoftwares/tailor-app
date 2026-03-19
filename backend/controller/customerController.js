const { Customers } = require("../models/index");
const { Op } = require('sequelize') ;
const {saveCustomerImages, updateCustomerImages} = require('./customerImagesController')
const formidable = require('formidable')
const path = require('path')
const fs = require('fs')
const config = require('../config')

exports.getAllCustomers = async (req, res) => {
  try {
    const customer = await Customers.findAll({});

    console.log("customer fetched successfully");

    res.status(200).json(customer);
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

// exports.createCustomer = async (req, res) => {
//   const { name, phoneNo, address, imageId } = req.body;

//   try {

//     const existingCustomer = await Customers.findOne({
//       where: {
//         name: name,
//         phoneNo: phoneNo
//       }
//     });

//     if (existingCustomer) {
//       return res.status(400).json({
//         message: "Customer with same name and phone number already exists"
//       });
//     }

//     const customer = await Customers.create({
//       name,
//       phoneNo,
//       address,
//       imageId
//     });

//     console.log("customer created successfully");

//     res.status(201).json({
//       message: "Customer created successfully",
//       data: customer
//     });

//   } catch (err) {
//     console.error("Error creating customer:", err);

//     res.status(500).json({
//       error: err.message
//     });
//   }
// };

exports.createCustomer = async (req, res) => {

  console.log('helllloooo')
 const customerDir = path.join(__dirname, `${config.DIRECTORY_PATH}/customer`);

 
  if (!fs.existsSync(customerDir)) {
    fs.mkdirSync(customerDir, { recursive: true });
  }

  const form = new formidable.IncomingForm({
    multiples: true,
    uploadDir: customerDir,
    keepExtensions: true
  });
  

  form.parse(req, async (err, fields, files) => {

    console.log('fields from customer frontend', fields)
    console.log('files from customer frontend', files)
    if (err) {
      return res.status(500).json({ error: err.message });
    }

     const userId = req.user?.id;

    const name = Array.isArray(fields.name) ? fields.name[0] : fields.name;
    const phoneNo = Array.isArray(fields.phoneNo) ? fields.phoneNo[0] : fields.phoneNo;
    const address = Array.isArray(fields.address) ? fields.address[0] : fields.address;

    try {

      const existingCustomer = await Customers.findOne({
        where: { name, phoneNo }
      });

      if (existingCustomer) {
        return res.status(400).json({
          message: "Customer with same name and phone number already exists"
        });
      }

      const customer = await Customers.create({
        name,
        phoneNo,
        address,
        userId
      });

      console.log("Customer created");

      const images = await saveCustomerImages(customer.customerId, files);

      res.status(201).json({
        message: "Customer created successfully",
        customer,
        images
      });

    } catch (error) {
      res.status(500).json({
        error: error.message
      });
    }

  });
};

// exports.updateCustomer = async (req, res) => {
//   const { id } = req.params; 
//   const { name, phoneNo, address, imageId } = req.body;

//   try {
   
//     const existingCustomer = await Customers.findOne({
//       where: {
//         name: name,
//         phoneNo: phoneNo,
//         customerId: { [Op.ne]: id } 
//       }
//     });

//     if (existingCustomer) {
//       return res.status(400).json({
//         message: "Customer with same name and phone number already exists"
//       });
//     }
    
//     const [updatedRows] = await Customers.update(
//       { name, phoneNo, address, imageId },
//       { where: { customerId: id } }
//     );

//     if (updatedRows === 0) {
//       return res.status(404).json({ message: "Customer not found" });
//     }

//     console.log("Customer updated successfully");

//     const updatedCustomer = await Customers.findByPk(id);

//     res.status(200).json({
//       message: "Customer updated successfully",
//       data: updatedCustomer
//     });

//   } catch (err) {
//     console.error("Error updating customer:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

exports.updateCustomer = async (req, res) => {

  console.log('inside update controller')

  const { id } = req.params;

  const form = new formidable.IncomingForm({
    multiples: true,
    uploadDir: path.join(__dirname, "../uploads"),
    keepExtensions: true
  });

  form.parse(req, async (err, fields, files) => {

    console.log('files', files, 'fields', fields)

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const name = Array.isArray(fields.name) ? fields.name[0] : fields.name;
    const phoneNo = Array.isArray(fields.phoneNo) ? fields.phoneNo[0] : fields.phoneNo;
    const address = Array.isArray(fields.address) ? fields.address[0] : fields.address;

    try {

      const existingCustomer = await Customers.findOne({
        where: {
          name,
          phoneNo,
          customerId: { [Op.ne]: id }
        }
      });
console.log('1')
      if (existingCustomer) {
        return res.status(400).json({
          message: "Customer with same name and phone number already exists"
        });
      }

      const [updatedRows] = await Customers.update(
        { name, phoneNo, address },
        { where: { customerId: id } }
      );

      if (updatedRows === 0) {
        return res.status(404).json({
          message: "Customer not found"
        });
      }
      console.log('2')
      const uploadedImages = await updateCustomerImages(id, fields, files);

      const updatedCustomer = await Customers.findByPk(id);

      res.status(200).json({
        message: "Customer updated successfully",
        customer: updatedCustomer,
        uploadedImages
      });

    } catch (error) {

      res.status(500).json({
        error: error.message
      });
    }
  });
};

exports.deleteCustomer = async (req, res) => {
  const { id } = req.params;

  try {
    const customer = await Customers.destroy({
      where: { customerId: id }
    });

    console.log("customer deleted successfully");

    res.status(200).json({ message: 'customer deleted successfully' });
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};