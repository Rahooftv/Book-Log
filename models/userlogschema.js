
const mongoose = require("mongoose")

const userLogSchema = new mongoose.Schema({
        userId:{type:mongoose.Schema.Types.ObjectId, ref:"User",required:true},
        bookId:{type:mongoose.Schema.Types.ObjectId, ref:"Book",required:true},
        status:{type:String,enum:["reading","read","want to read"]},
        rating:{type:Number,min:0,max:5},
        review:{type:String},
        updatedAt:{type:Date,default:Date.now}

})

const UserLog = mongoose.model("UserLog",userLogSchema)
module.exports = UserLog