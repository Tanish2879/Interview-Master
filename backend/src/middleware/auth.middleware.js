const jwt = require("jsonwebtoken");
const tokenBlacklistModel = require("../models/blacklist.model")


async function authUser(req,res,next){

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Token not provided"
        })
    }

    const istokenBlacklisted = await tokenBlacklistModel.findOne({
        token})

        if(istokenBlacklisted){
            res.status(401).json({
                message:"The token is invalid"
            })
        }


    try{
        const decoded = jwt.verify(token , process.env.JWT_SCERET )
        req.user = decoded;

    }catch(error){
        res.status(401).json({
            message:"Invalid Token"
        })

    }
}

module.exports = {authUser}