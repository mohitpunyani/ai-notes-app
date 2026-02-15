import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/auth.model.js";

export const signupService = async ({ name, email, password }) => {
  const exists = await User.findOne({ email });
  if (exists) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(password, 10); // hash the password using bcrypt 

  // store data in DB
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" } // token will expire in 1 day
  );
  // don't store token in DB
  const userResponse = {
    id: user._id,
    name: user.name,
    email: user.email,
  };

  // token keep outside the user object during response
  return { user: userResponse , token};
};

export const loginService = async ({ email, password }) => {

  // during login we fetch data from DB
  const user = await User.findOne({ email });
  // console.log(user,'user');
  if (!user) throw new Error("Invalid credentials"); // u are login with wrong email , user not found there is no user
  // with that mail

  const isMatch = await bcrypt.compare(password, user.password); // compare the password
  if (!isMatch) throw new Error("Invalid credentials"); // u are login with wrong password
 // token and password both have to match then only login

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
  
  // add token to user object
  
  const userResponse = {
    id: user._id,
    name: user.name,
    email: user.email,
    
  };

  return {user: userResponse , token}
};
