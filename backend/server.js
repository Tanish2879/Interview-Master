require("dotenv").config();
const app = require("./src/app");
const connectToDb = require("./src/config/db");

connectToDb();

app.listen(3000,()=>{
    console.log("The Server is running at port number 3000");
})