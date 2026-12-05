import crypto from "crypto";
import { TreeModel } from "../models/tree.model.js";
import { UserModel } from "../models/user.model.js";

const generateCode = () => crypto.randomBytes(3).toString("hex").toUpperCase();

export const createTree = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ message: "your family tree name" });
    }

    const tree = await TreeModel.create({
      name,
      description: description || "",
      adminCode: `ADM-${generateCode()}`,
      memberCode: `MEM-${generateCode()}`,
      createdBy: req.user._id,
    });

    await UserModel.findByIdAndUpdate(req.user._id, {
      treeId: tree._id,
      role: "admin",
    });

    return res.status(200).json(tree);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const joinTree = async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) {
      return res.status(400).json({ message: "your family tree code" });
    }

    const cleanCode = code.trim().toUpperCase();
    const tree = await TreeModel.findOne({
      $or: [{ adminCode: cleanCode }, { memberCode: cleanCode }],
    });

    if (!tree) {
      return res.status(400).json({ message: "error code" });
    }

    const role = tree.adminCode === cleanCode ? "admin" : "user";

    await UserModel.findByIdAndUpdate(req.user._id, {
      treeId: tree._id,
      role,
    });

    return res.status(200).json({
      message: "success",
      treeId: tree._id,
      treeName: tree.name,
      role,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const getMyTree = async (req, res) => {
  try {
    if (!req.user.treeId) {
      return res.status(400).json({ message: "you don't join any family tree" });
    }

    const tree = await TreeModel.findById(req.user.treeId);
    return res.status(200).json(tree);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
  
};
export const setMemberEditPermission = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(400).json({ message: "only admin access" });
    }

    const { memberUserId, canEdit } = req.body;
    const member = await UserModel.findOne({
      _id: memberUserId,
      treeId: req.user.treeId,
    });

    if (!member) {
      return res.status(400).json({ message: "not found user" });
    }

    member.canEdit = Boolean(canEdit);
    await member.save();

    return res.status(200).json({
      message: member.canEdit ? "you should edit" : "you should't edit",
      user: { _id: member._id, canEdit: member.canEdit },
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};