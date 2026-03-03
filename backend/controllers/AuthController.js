import AuthModel from "../models/AuthModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    // console.log("REQ BODY:", req.body);
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.json({ message: "All fields are required", status: false });
    }
    const checkUser = await AuthModel.findOne({email});
    if (checkUser) {
      return res.json({
        message: "User with same email already exists",
        status: false,
      });
    }
    const user = new AuthModel({ name, email, password });
    user.password = await bcrypt.hash(password, 10);
    await user.save();
    return res.json({ message: "User signned up!!", status: true, user });
  } catch (error) {
    return res.status(500).json({ message: error.message, status: false });
  }
};

export const login = async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;
    if (!email || !password) {
      return res.json({ message: "All fields are required", status: false });
    }
    const checkEmail = await AuthModel.findOne({ email });
    if (!checkEmail) {
      return res.json({
        message: "Email entered is incorrect!!",
        status: false,
      });
    }
    const checKPassword = await bcrypt.compare(password, checkEmail.password);
    if (!checKPassword) {
      return res.json({
        message: "Password entered is incorrect!!",
        status: false,
      });
    }
    const accessToken = jwt.sign(
      { id: checkEmail._id, email: checkEmail.email },
      process.env.secretKey,
      { expiresIn: "5s" },
    );
    const refreshToken = jwt.sign(
      { id: checkEmail._id, email: checkEmail.email },
      process.env.refreshSecretKey,
      { expiresIn: "2h" },
    );
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });
    return res.json({
      message: "User Logged In!!",
      status: true,
      name: checkEmail.name,
      password: checkEmail.password,
      token: accessToken,
      refreshToken:refreshToken
    });
  } catch (error) {
    return res.status(500).json({ message: error.message, status: false });
  }
};


export const refresh=async(req,res)=>{
  try {
    const token=req.cookies.refreshToken;
    if(!token){
      return res.json({message:"Token not found!!",status:false});
    }
    const decode=jwt.verify(token,process.env.refreshSecretKey);
    const newAccessToken=jwt.sign(
      { id: decode._id, email: decode.email },
      process.env.secretKey,
      { expiresIn: "5s" },
    );
    return res.json({message:"New Access Token generated!!",accessToken:newAccessToken,status:true})
  } catch (error) {
    return res.json({message:error.message,status:false})
  }
}
export const logoutToken = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) {
      return res.json({ message: "Token not found", status: false });
    }
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });
    return res.json({ message: "LoggedOut", status: true });
  } catch (error) {
    return res.status(500).json({ message: error.message, status: false });
  }
};

export const profile = (req, res) => {
  res.json({
    status: true,
    message: "Protected route working",
    user: req.user
  });
};