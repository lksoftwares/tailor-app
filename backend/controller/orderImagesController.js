const { Order_txn_images, Order_txn, Customers } = require("../models/index");
const { Op } = require("sequelize");
const formidable = require("formidable");
const path = require("path");
const fs = require("fs");
const config = require("../config");

const dotenv = require("dotenv");

const env = process.env.NODE_ENV || "development";

dotenv.config({
    path: path.resolve(__dirname, `../.env.${env}`)
});

exports.getAllOrderTxnImages = async (req, res) => {
    try {
        const images = await Order_txn_images.findAll();

        res.status(200).json({
            message: "Order txn images fetched successfully",
            data: images
        });

    } catch (err) {
        console.error("Error fetching order txn images:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.getImagesForOrder = async (req, res) => {

    const { orderId } = req.params;

    if (!orderId) {
        return res.status(400).json({ message: "orderId is required" });
    }

    try {

        const images = await Order_txn_images.findAll({
            where: { orderId }
        });

        res.status(200).json({
            message: "Order images fetched successfully",
            data: images
        });

    } catch (err) {
        console.error("Error fetching order images:", err);
        res.status(500).json({ error: err.message });
    }
};



exports.createOrderTxnImage = async (req, res) => {

    const form = new formidable.IncomingForm({
        multiples: true,
        uploadDir: path.join(__dirname, config.DIRECTORY_PATH),
        keepExtensions: true
    });

    form.parse(req, async (err, fields, files) => {

        if (err) {
            console.error("Form parse error:", err);
            return res.status(500).json({ error: "Error uploading images" });
        }

        const orderId = Array.isArray(fields.orderId)
            ? fields.orderId[0]
            : fields.orderId;

        if (!orderId) {
            return res.status(400).json({ message: "orderId is required" });
        }

        try {

            let uploadedFiles = [];

            if (files.imageUrl) {

                const images = Array.isArray(files.imageUrl)
                    ? files.imageUrl
                    : [files.imageUrl];

                for (const file of images) {

                    const ext = path.extname(file.originalFilename);
                    const newFileName = `${orderId}_${Date.now()}${ext}`;

                    const newPath = path.join(
                        __dirname,
                        `${config.DIRECTORY_PATH}/orderTxn${process.env.FIN_YEAR}`,
                        newFileName
                    );

                    fs.renameSync(file.filepath, newPath);

                    const imageUrl = `${config.IMAGE_PATH}/orderTxn${process.env.FIN_YEAR}/${newFileName}`;

                    const savedImage = await Order_txn_images.create({
                        orderId,
                        imageUrl
                    });

                    uploadedFiles.push(savedImage);
                }
            }

            res.status(201).json({
                message: "Order txn images uploaded successfully",
                data: uploadedFiles
            });

        } catch (error) {
            console.error("Error saving order images:", error);
            res.status(500).json({ error: error.message });
        }
    });
};



exports.saveOrderTxnImages = async (orderId, files) => {

    console.log('files in save', files)
    let uploadedFiles = [];

    if (files.image) {

        const images = Array.isArray(files.image)
            ? files.image
            : [files.image];
        console.log('insied save img')
        for (const file of images) {
            console.log('insied save img2')
            const ext = path.extname(file.originalFilename);
            const newFileName = `${orderId}_${Date.now()}${ext}`;
            console.log('new file name is save: ', newFileName)

            // const newPath = path.join(
            //     __dirname,
            //     config.DIRECTORY_PATH,
            //     `orderTxn${process.env.FIN_YEAR}`,
            //     newFileName
            // );

            const newPath = path.join(
                path.dirname(file.filepath),
                newFileName
            );
            console.log('mew pathh', newPath)

            fs.renameSync(file.filepath, newPath);

            const imageUrl = `${config.IMAGE_PATH}/orderTxn${process.env.FIN_YEAR}/${newFileName}`;

            console.log('image url', imageUrl)

            const savedImage = await Order_txn_images.create({
                orderId,
                imageUrl
            });

            uploadedFiles.push(savedImage);
        }
    }

    return uploadedFiles;
};

exports.updateOrderTxnImages = async (orderId, fields, files) => {
    console.log('inside update order img')
    console.log('files', files)

    let removedImages = [];

    if (fields.removedImages) {
        try {
            removedImages = JSON.parse(fields.removedImages);
        } catch (e) {
            removedImages = [];
        }
    }

    console.log('removed imgs', removedImages)


    for (const img of removedImages) {

        console.log('inside removed imgs')
        if (!img || img.trim() === "") continue;

        const fileName = path.basename(img);

        console.log('filename:', fileName)

        const imgPath = path.join(
            process.cwd(),
            config.DIRECTORY_PATH,
            `orderTxn${process.env.FIN_YEAR}`,
            fileName
        );

        console.log('img paht', imgPath)

        if (fs.existsSync(imgPath)) {
            fs.unlinkSync(imgPath);
        }

        await Order_txn_images.destroy({
            where: {
                orderId,
                imageUrl: img
            }
        });
    }

    const images = files.image
        ? Array.isArray(files.image)
            ? files.image
            : [files.image]
        : [];

    console.log('images in updtae', images)

    const uploadedImages = [];

    for (const file of images) {

        const ext = path.extname(file.originalFilename);
        const newFileName = `${orderId}_${Date.now()}${ext}`;

        console.log('new file name in update', newFileName)
        const newPath = path.join(
            path.dirname(file.filepath),
            newFileName
        );

        console.log('new pathhh', newPath)

        console.log('file.filepath', file)
        console.log('newPath', newPath)
        fs.renameSync(file.filepath, newPath);

        const imageUrl = `${config.IMAGE_PATH}/orderTxn${process.env.FIN_YEAR}/${newFileName}`;

        console.log('image url in update', imageUrl)
        await Order_txn_images.create({
            orderId,
            imageUrl
        });

        uploadedImages.push(imageUrl);
    }

    return uploadedImages;
};

exports.deleteOrderTxnImage = async (req, res) => {

    const { id } = req.params;

    try {

        const deleted = await Order_txn_images.destroy({
            where: { id }
        });

        if (!deleted) {
            return res.status(404).json({ message: "Order txn image not found" });
        }

        res.status(200).json({
            message: "Order txn image deleted successfully"
        });

    } catch (err) {
        console.error("Error deleting order image:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.getAllOrdersWithImages = async (req, res) => {
    try {
        const orders = await Order_txn.findAll({
            include: [
                {
                    model: Order_txn_images,
                    as: "images",
                    attributes: ["id", "imageUrl", "createdAt", "updatedAt"]
                },
                {
                    model: Customers,
                    as: "customer",
                    attributes: ["customerId", "name", "phoneNo"]
                }
            ],
            order: [["createdAt", "DESC"]]
        });

        console.log("ORDER with images fetched successfully");
        res.status(200).json(orders);
    } catch (err) {
        console.error("Error fetching customers:", err);
        res.status(500).json({ error: err.message });
    }
};