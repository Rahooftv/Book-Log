
const {Router}= require("express")

const {userLogin,userRegister}= require("../controllers/user")


const router = Router()

router.post("/register",userRegister)
router.post("/login",userLogin)

module.exports = router