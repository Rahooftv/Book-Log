const express = require("express")
const cookieParser = require("cookie-parser")
const connectDB =require("./db")
const userRoute = require("./routes/userRoute")
const bookRoute = require("./routes/bookRoute")


const app = express()
app.use(express.json())

app.use(cookieParser())

connectDB()

app.use("/api/user",userRoute)
app.use("/api/book",bookRoute)


app.listen(3000,()=>{
    console.log("server is running")
})