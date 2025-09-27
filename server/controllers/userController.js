import UserModel from "../models/UserModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Car from "../models/Car.js";

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET_KEY, { expiresIn: "7d" });
};

// REGISTER
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password || password.length < 8) {
      return res.json({ success: false, message: "Fill all fields (password min 8 chars)" });
    }

    const userExists = await UserModel.findOne({ email });
    if (userExists) {
      return res.json({ success: false, message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserModel.create({ name, email, password: hashedPassword });

    const token = generateToken(user._id.toString());
    res.json({ success: true, token });
  } catch (error) {
    console.error("REGISTER ERROR:", error.message);
    res.json({ success: false, message: "Something went wrong" });
  }
};

// LOGIN
export const loginUser = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body); // debug

    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) return res.json({ success: false, message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ success: false, message: "Invalid credentials" });

    const token = generateToken(user._id.toString());
    res.json({ success: true, token });
  } catch (error) {
    console.error("LOGIN ERROR:", error.message);
    res.json({ success: false, message: "Something went wrong" });
  }
};

// Get User data using Token(JWT)

export const getUserData = async(req,res)=>{
  try {
    const {user} = req;
    res.json({success: true,user})
  } catch (error) {
    console.log(error.message);
    res.json({success:false, message: error.message})
    
  }
}

//get all car for the fronteexport

export const getCars = async(req,res)=>{
  try {
    const  cars = await Car.find({isAvaliable:true})

    
    res.json({success: true,cars})
  } catch (error) {
    console.log(error.message);
    res.json({success:false, message: error.message})
    
  }
}