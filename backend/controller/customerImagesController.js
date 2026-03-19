const { Customers, CustomerImages } = require("../models/index");
const { Op } = require("sequelize");
const formidable = require("formidable");
const path = require("path");
const fs = require("fs");
const config = require('../config')

exports.getAllCustomerImages = async (req, res) => {
    try {
        const images = await CustomerImages.findAll();
        console.log("Customer images fetched successfully");
        res.status(200).json(images);
    } catch (err) {
        console.error("Error fetching customer images:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.getCustomerImagesForCustomer = async (req, res) => {
    const { customerId } = req.params;

    if (!customerId) {
        return res.status(400).json({ message: "customerId is required" });
    }

    try {
        const images = await CustomerImages.findAll({
            where: { customerId }
        });

        res.status(200).json({
            message: "Customer images fetched successfully",
            data: images
        });

    } catch (err) {
        console.error("Error fetching customer images:", err);
        res.status(500).json({ error: err.message });
    }
};

// exports.createCustomerImage = async (req, res) => {
//   const { customerId, imageUrl } = req.body; // <-- include customerId

//   if (!customerId) {
//     return res.status(400).json({ message: "customerId is required" });
//   }

//   try {
//     const newImage = await CustomerImages.create({ customerId, imageUrl });

//     console.log("Customer image created successfully");

//     res.status(201).json({
//       message: "Customer image created successfully",
//       data: newImage
//     });
//   } catch (err) {
//     console.error("Error creating customer image:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

exports.createCustomerImage = async (req, res) => {
    console.log("API HIT: createCustomerImage");

    const form = new formidable.IncomingForm({
        multiples: true,
        uploadDir: path.join(__dirname, config.DIRECTORY_PATH),
        keepExtensions: true
    });

    form.parse(req, async (err, fields, files) => {

        console.log("FIELDS RECEIVED:", fields);
        console.log("FILES RECEIVED:", files);

        if (err) {
            console.error("Form parse error:", err);
            return res.status(500).json({ error: "Error uploading images" });
        }

        const customerId = Array.isArray(fields.customerId)
            ? fields.customerId[0]
            : fields.customerId;

        console.log("CUSTOMER ID:", customerId);

        if (!customerId) {
            console.log("CUSTOMER ID MISSING");
            return res.status(400).json({ message: "customerId is required" });
        }

        try {
            let uploadedFiles = [];

            if (files.imageUrl) {

                const images = Array.isArray(files.imageUrl)
                    ? files.imageUrl
                    : [files.imageUrl];

                console.log("TOTAL IMAGES:", images.length);

                for (const file of images) {

                    console.log("PROCESSING FILE:", file);

                    const ext = path.extname(file.originalFilename);
                    const newFileName = `${customerId}_${Date.now()}${ext}`;

                    const newPath = path.join(path.dirname(file.filepath), newFileName);

                    fs.renameSync(file.filepath, newPath);

                    const imageUrl = `${config.IMAGE_PATH}/${newFileName}`;

                    console.log("IMAGE URL:", imageUrl);

                    const savedImage = await CustomerImages.create({
                        customerId,
                        imageUrl
                    });

                    console.log("DB SAVED:", savedImage);

                    uploadedFiles.push(savedImage);
                }
            } else {
                console.log("NO IMAGES FOUND IN REQUEST");
            }

            console.log("Customer images uploaded + saved in DB");

            res.status(201).json({
                message: "Customer images uploaded successfully",
                data: uploadedFiles
            });

        } catch (error) {
            console.error("ERROR SAVING TO DB:", error);
            res.status(500).json({ error: error.message });
        }
    });
};

exports.saveCustomerImages = async (customerId, files) => {
    let uploadedFiles = [];

    console.log('files in save customer', files)
    if (files.imageUrl) {
        const images = Array.isArray(files.imageUrl)
            ? files.imageUrl
            : [files.imageUrl];

        for (const file of images) {

            const ext = path.extname(file.originalFilename);
            const newFileName = `${customerId}_${Date.now()}${ext}`;

            const newPath = path.join(path.dirname(file.filepath), newFileName);

            fs.renameSync(file.filepath, newPath);

            const imageUrl = `${config.IMAGE_PATH}/customer/${newFileName}`;

            const savedImage = await CustomerImages.create({
                customerId,
                imageUrl
            });

            uploadedFiles.push(savedImage);
        }
    }

    return uploadedFiles;
};


exports.updateCustomerImages = async (customerId, fields, files) => {

    const removedImages = fields.removedImages
        ? Array.isArray(fields.removedImages)
            ? fields.removedImages
            : [fields.removedImages]
        : [];
        console.log('3')

        console.log('removed images: ', removedImages)

    for (const img of removedImages) {

    if (!img || img.trim() === "") continue;

    const fileName = path.basename(img);

    const imgPath = path.join(__dirname, `${config.DIRECTORY_PATH}/customer`, fileName);

    console.log("Deleting:", imgPath);

    if (fs.existsSync(imgPath)) {
        fs.unlinkSync(imgPath);
    }

    await CustomerImages.destroy({
        where: {
            customerId,
            imageUrl: img
        }
    });
}

    const images = files.imageUrl
        ? Array.isArray(files.imageUrl)
            ? files.imageUrl
            : [files.imageUrl]
        : [];

    const uploadedImages = [];

    for (const file of images) {
        console.log('5')

        const ext = path.extname(file.originalFilename);
        const newFileName = `${customerId}_${Date.now()}${ext}`;

        // const newPath = path.join(path.dirname(file.filepath), newFileName);
        const newPath = path.join(__dirname, `${config.DIRECTORY_PATH}/customer`, newFileName);
        console.log('new pathh:', newPath)

        fs.renameSync(file.filepath, newPath);

        const imageUrl = `${config.IMAGE_PATH}/customer/${newFileName}`;
        console.log('image url in update:', imageUrl)

        await CustomerImages.create({
            customerId,
            imageUrl
        });

        uploadedImages.push(imageUrl);
    }
console.log('6')
    return uploadedImages;
};

exports.deleteCustomerImage = async (req, res) => {
    const { id } = req.params;

    try {
        const deleted = await CustomerImages.destroy({
            where: { id }
        });

        if (!deleted) {
            return res.status(404).json({ message: "Customer image not found" });
        }

        console.log("Customer image deleted successfully");

        res.status(200).json({ message: "Customer image deleted successfully" });
    } catch (err) {
        console.error("Error deleting customer image:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.getAllCustomersWithImages = async (req, res) => {
    try {
        const customers = await Customers.findAll({
            include: [
                {
                    model: CustomerImages,
                    as: "images",
                    attributes: ["id", "imageUrl", "createdAt", "updatedAt"]
                }
            ],
             order: [["createdAt", "DESC"]]
        });

        console.log("Customers with images fetched successfully");
        res.status(200).json(customers);
    } catch (err) {
        console.error("Error fetching customers:", err);
        res.status(500).json({ error: err.message });
    }
};