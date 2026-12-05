import { UserModel } from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signUp = async (req, res) => {
  try {
    const body = req.body;

    const isUserExist = await UserModel.findOne({ email: body.email });
    if (isUserExist) {
      return res.status(400).json("User already exists");
    }


    const hashedPass = await bcrypt.hash(body.password, 10);

  
    const response = await UserModel.create({
      name: body.name,
      email: body.email,
      password: hashedPass,
    });

  
    const token = jwt.sign(
      {
        email: response.email,
        name: response.name,
        _id: response._id,
      },
      "SECRET_WORD",
      { expiresIn: "7d" }
    );
    return res.status(200).json(token);

  } catch (error) {
    console.log("Үүссэн алдаа:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  const body = req.body;

  const user = await UserModel.findOne({
    email: body.email,
  }).select("+password");


  if (!user) return res.status(400).json("User not found");

  const isValid = await bcrypt.compare(body.password, user.password);

  if (!isValid) return res.status(400).json("wrong password");

  const token = await jwt.sign(
    {
      email: user.email,
      name: user.name,
      _id: user._id,
    },
    "SECRET_WORD",
    { expiresIn: "30d" },
  );

  return res.status(200).json(token);
};
