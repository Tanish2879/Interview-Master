const userModel = require("../models/usermodel")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUserController = async (req,res)=>{
    const {username , email , password } = req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            message: "Please provide me username , email and password"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [{username} , {email}]
    })

    if(isUserAlreadyExists){
        return res.status(400).json({
            message:"User alredy exists with this email and password"
        })
    }
    const hash = await bcrypt.hash(password,10);

    const user = await  userModel.create({
        username,
        email,
        password :hash
    })

    const token = jwt.sign(
    {id: user._id , username:user.username}, process.env.JWT_SECRET,
    {expiresIn: "1d"})

    res.cookie("token", token)

    res.status(201).json({
        message:"User registered successfully",
        user:{
            id:user._id,
            username: user.username,
            email: user.email

        }
    })


}


const loginUserController = async (req,res)=>{
    const {email , password } = req.body;

    const user = await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message: "invalid email or password"
        })    
    }

    const isPasswordValid = await bcrypt.compare(password, user.password) 

    if(!isPasswordValid){
        return res.status(400).json({
            message :"password is invalid"

        })
    }

    const token = jwt.sign(
    {id: user._id , username:user.username}, process.env.JWT_SECRET,
    {expiresIn: "1d"})

    res.cookie("token", token)
    res.status(201).json({
        message:"User logined successfully",
        user:{
            id:user._id,
            username: user.username,
            email: user.email

        }
    })

}
module.exports = {registerUserController , loginUserController}