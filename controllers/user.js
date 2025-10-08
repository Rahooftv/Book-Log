const User = require("../models/userSchema")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


const JWT_SECRET = "jwt_secret_key"
const userRegister = async (req,res)=> {
  try{
   const {email,name,password}= req.body

    const existingUser = await User.findOne({email})
    if (existingUser){
      return res.status(400).json({message:"user already exists"})
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const newUser = new User({name,email,password:hashedPassword})
    await newUser.save()

    res.status(201).json({message:"user registered successfully"})
  }catch(err){
    console.error(err)
    res.status(500).json({message:"Server error"})
  }
}


const userLogin = async (req,res)=>{
  try{

    const {email,password}= req.body
    const user = await User.findOne({email})
    if(!user){
      return res.status(400).json({ message:"invalid credentials"})
    }

    const match = await bcrypt.compare(password,user.password)
    if (!match) {
      return res.status(400).json({ message: "invalid credentials" })
    }

    
    const token = jwt.sign({id: user._id},JWT_SECRET,{expiresIn:"1h"})
    res.cookie("token", token, {
      httpOnly: true,  
      sameSite: "strict",
      maxAge: 60 * 60 * 1000 
    })
    res.status(200).json({message:"Login successful",token})
  }catch(err){
    console.error(err)
    res.status(500).json({message:"server error"})
  }
}

module.exports = { userRegister,userLogin}
