const mongoose = require("mongoose");
  
async function connectToDb(){
    try{ 
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MONGODB Database")

    }
    catch(error){
        console.log("Not able to connect to the database")
    }
} 



module.exports = connectToDb;