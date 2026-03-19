const { Roles } = require("../models/index");
const { Op } = require('sequelize') ;

exports.getAllRoles = async (req, res) => {
  try {
    const role = await Roles.findAll({});

    console.log("roles fetched successfully");

    res.status(200).json(role);
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

exports.createRole = async (req, res) => {
  const { roleName, active } = req.body;

  try {
      const existingRole = await Roles.findOne({
      where: { roleName }
    });

    if (existingRole) {
      return res.status(400).json({
        message: "Role already exists"
      });
    }

    const role = await Roles.create({
      roleName: roleName,
      active: active ?? true
    });

    console.log("Role created successfully");

    res.status(201).json({
      message: "Role created successfully",
      data: role
    });

  } catch (err) {
    console.error("Error creating role:", err);
    res.status(500).json({
      error: err.message
    });
  }
};

exports.updateRole = async (req, res) => {
  const { id } = req.params;
  const { roleName, active } = req.body;

  try {
    const existingRole = await Roles.findOne({
      where: {
        roleName: roleName,
        roleId: {
          [Op.ne]: id 
        }
      }
    });

    if (existingRole) {
      return res.status(400).json({
        message: "Role already exists"
      });
    }

    const role = await Roles.update(
      {
        roleName,
        active
      },
      {
        where: { roleId: id }
      }
    );

    if (role[0] === 0) {
      return res.status(404).json({ message: "Role not found" });
    }

    console.log("role updated successfully");

    res.status(200).json({ message: "Role updated successfully" });

  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};

exports.deleteRole = async (req, res) => {
  const { id } = req.params;

  try {
    const role = await Roles.destroy({
      where: { roleId: id }
    });

    console.log("role deleted successfully");

    res.status(200).json({ message: 'role deleted successfully' });
  } catch (err) {
    console.log("err: ", err);
    res.status(500).json({ error: err.message });
  }
};