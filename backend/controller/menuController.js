const { Menus } = require("../models/index");

exports.getMenuItems = async (req, res) => {
    try {
        const menu = await Menus.findAll({});
        console.log("Menus fetched successfully");
        res.status(200).json(menu);
      } catch (err) {
        console.log("err: ", err);
        res.status(500).json({ error: err.message });
      }
}