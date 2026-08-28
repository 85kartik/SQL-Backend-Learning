const userModel = require('../modules/userModel');

const getUsers = async (req, res) => {
  try {
    const users = await userModel.getAllUsers();
    return res.status(200).send({
      success: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send({
      success: false,
      message: "Server error",
    });
  }
};

const getUser = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).send({
        success: false,
        message: "Invalid user id",
      });
    }
    const user = await userModel.getUserById(id);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).send({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send({
      success: false,
      message: "Server error",
    });
  }
};

const addUser = async (req, res) => {
  try {
    const { name, email } = req.body || {};
    if (!name || !email) {
      return res.status(400).send({
        success: false,
        message: "name and email are required",
      });
    }
    const newUser = await userModel.createUser(name, email);
    return res.status(201).send({
      success: true,
      message: "User created successfully",
      data: newUser,
    });
  } catch (err) {
    console.error(err);
    if (err.code === '23505') {
      return res.status(409).send({
        success: false,
        message: "Email already exists",
      });
    }
    return res.status(500).send({
      success: false,
      message: "Server error",
    });
  }
};

const editUser = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).send({
        success: false,
        message: "Invalid user id",
      });
    }
    const { name, email } = req.body || {};
    if (!name || !email) {
      return res.status(400).send({
        success: false,
        message: "name and email are required",
      });
    }
    const updated = await userModel.updateUser(id, name, email);
    if (!updated) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).send({
      success: true,
      message: "User updated successfully",
      data: updated,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send({
      success: false,
      message: "Server error",
    });
  }
};

const removeUser = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).send({
        success: false,
        message: "Invalid user id",
      });
    }
    const deleted = await userModel.deleteUser(id);
    if (!deleted) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).send({
      success: true,
      message: "User deleted",
      data: deleted,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).send({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  getUsers,
  getUser,
  addUser,
  editUser,
  removeUser,
};