const bcrypt = require('bcrypt');
const User = require("../models/User")
const jwt = require("jsonwebtoken")
require('dotenv').config()


// Signup 

exports.signup = async (req, res) =>{
  try{
      const{name, email, password} = req.body;

      // Empty filed checking
      if(!name || !email || !password){
        return res.status(400).json({
          success:false,
          message: " Filed all the detail carefully"
        })
      }

      // checking for existing user
      const existingUser = await User.findOne({email})
      if(existingUser){
        return res.status(400).json({
          success: false,
          message : "User already exists"
        });
      }

      const hashedPassword = await bcrypt.hash(password,10);

      await User.create({
        name,
        email,
        password : hashedPassword
      });

      return res.status(200).json({
        success: true,
        message : "User Registered Successfully"
      })

  }
  catch(error){
    return res.status(500).json({
      success: false,
      message: "User Failed to register"
    });
  }
};








// Login 

exports.login = async (req, res) =>{
  try{
    const{email,password} = req.body

    if(!email || !password){
      return res.status(400).json({
        success: false,
        message :"Filed All the details carefully"
      })
    }

    // checking if ther user exists or not

    const user = await User.findOne({email});

    if(!user){
      return res.status(400).json({
        success: false,
        message : "User not Found"
      });
    }
      const isMatch = await bcrypt.compare(password, user.password);

      
    if(!isMatch){
      return res.status(400).json({
        success: false,
        message : "Incorrect Password"
      });
    }
    

    // creating a token
    const token = jwt.sign(
      {
        id : user._id,
        email : user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );
    
    user.password = undefined;
        res
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
      })
      .status(200)
      .json({
        success: true,
        message: "Login successful",
        user,
      });

  }
  catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};