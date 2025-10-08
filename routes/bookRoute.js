const {Router}= require("express")
const {createBook,getBooks, getBookById, updateBook, deleteBook} = require("../controllers/book")
const authMiddleware = require("../middleware/authMiddleware")

const router = Router()

router.post("/create",authMiddleware ,createBook)
router.get("/all",authMiddleware,getBooks)
router.get("/:id",authMiddleware,getBookById)
router.patch("/update/:id",authMiddleware,updateBook)
router.delete("/delete/:id",authMiddleware,deleteBook)


module.exports = router