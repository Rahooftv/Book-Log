const jwt = require("jsonwebtoken")


const JWT_SECRET = "jwt_secret_key"

const authMiddleware = (req,res,next) => {
  try {
    
    const token = req.cookies.token;
    if(!token){
      return res.status(401).json({message:"No token, authorization denied" })
    }


    jwt.verify(token, JWT_SECRET, (err,decoded) => {
      if(err){
        return res.status(401).json({ message: "Invalid or expired token" })
      }
      req.user = decoded
      next()
    });
  }catch(err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
};

module.exports = authMiddleware
