const Book = require("../models/bookschema")
const UserLog = require("../models/userlogschema")

const createBook = async (req,res)=>{
    try{
        const {title,author,publishYear,genres} =req.body
        const newBook = new Book({title,author,publishYear,genres})
        await newBook.save()
        res.status(201).json({message:"book creates successfully"})

    }catch(err){
        console.log(err)
        res.status(500).json({message:"server error"})
    }

}

const getBooks =async (req,res)=>{
    try{
        const books = await Book.find()
        res.status(200).json(books)

    }catch(err){
        console.log(err)
        res.status(500).json({message:"server error"})
    }
}

const getBookById =async(req,res)=>{
    try{
        const {id}= req.params
        const book = await Book.findById(id)
        if(!book){
            return res.status(404).json({message:"book not found"})

        }
        res.status(200).json(book)
    }catch(err){
        console.error(err)
            res.status(500).json({message:"server error"})
        
    }
}
const updateBook = async (req,res)=>{
    try{
        const{id} =req.params

        const book = await Book.findByIdAndUpdate(id,req.body,{new:true})
        if(!book){
            return res.status(404).json({message:"book not found"})

        }
        res.status(200).json({message:"book updated",book})

    
    }catch(err){
        console.error(err)
        res.status(500).json({message:"server error"})
    }
}

const deleteBook = async(req,res)=>{
    try{
        const {id}= req.params
        const book = await Book.findByIdAndDelete(id)
        if(!book){
            return res.status(404).json({message:"book not found"})
        }
        res.status(200).json({message:"book deleted"})
    }catch(err){
        console.error(err)
        res.status(500).json({message:"server error"})
    }
}


async function updateBookAverage(bookId) {
  const result = await UserLog.aggregate([
    { $match: { bookId: new mongoose.Types.ObjectId(bookId), userRating: { $ne: null } } },
    { $group: { _id: null, avgRating: { $avg: "$userRating" } } }
  ]);

  const avg = result.length > 0 ? result[0].avgRating : 0;
  await Book.findByIdAndUpdate(bookId, { averageRating: avg });
}

module.exports = {createBook,getBooks,getBookById,updateBook,deleteBook,updateBookAverage}