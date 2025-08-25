const { error } = require('console')
const jwt=require('jsonwebtoken')
const authenticateJWT=(req,res,next)=>{
    const token=req.headers.authorization?.split(' ')[1]
    if(!token) return res.status(401).json({error:'token missing'})

        try{
            const decoded=jwt.verify(token,process.env.JWT_SECRET)
            req.user=decoded
            next()
        }
         catch{
            res.status(401).json({error:' invalid token'})

         }
}
module.exports=authenticateJWT