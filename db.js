const mongoose = require("mongoose")

const connectDB = async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/BookLog")
        console.log("mongo connected")
    }catch(err){
        console.error("connection failed",err)
        process.exit(1)
         
    }
}

module.exports = connectDB