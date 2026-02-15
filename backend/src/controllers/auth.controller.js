import { signupService, loginService } from "../service/auth.service.js";

// post request signup and login
export const signup = async (req, res, next) => {
  try {
    const { user ,token} = await signupService(req.body);
    // console.log(user,"user in signup")
    res.status(201).json({message: "User registered successfully", user ,token});
}
  catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { user ,token} = await loginService(req.body);
    // console.log(user,"data in login")
    res.json({message: "User logged in successfully", user ,token});
  } catch (err) {
    next(err);
  }
};
// get request get me (protected route) and logout
export const getMe = async (req, res, next) => {
  try {
    const user = req.user;
    // console.log(user,"user in getMe")
    res.json({message:"User fetched successfully",user });
  } catch (err) {
    next(err);
  }
};
export const logout = async (req, res, next) => {
  try {
    // logout kar rahe hain means token remove kar rahe hain frontend se
    // For JWT, logout is handled on client side
    // Backend just confirms logout action
    // No token manipulation
    // No DB access
    // Clean and predictable
    res.json({message:"User logged out successfully"});
  } catch (err) {
    next(err);
  }
};
export const getTrashNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ user: req.user._id, isDeleted: true });
    res.json({message:"Trash notes fetched successfully",notes});
  } catch (err) {
    next(err);
  }
};
