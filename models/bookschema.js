const mongoose = require("mongoose")

const bookSchema =  new mongoose.Schema({
    title:{type:String,required:true},
    author:{type:String,required:true},
    publishYear:{type:Number},
    genres:{type:String},
    averageRating:{type:Number,default:0}
})


const Book = mongoose.model("Book",bookSchema)
module.exports =Book

