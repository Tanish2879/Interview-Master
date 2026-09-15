const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    username : {
        type:String,
        unique: [true,"User already exists in the database"],
        required: true,
    },

    email:{
        type: String,
        unique: [true,"user is already registered with this email"], 
        required: true
    },

    password:{
        type: String,
        required: true
    }
})

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;