const express=require('express')

const router=express.Router()
const authenticateJWT=require('../utility/utility')

router.get('/data',authenticateJWT,(req,res)=>{
    res.json({message:'this is protected data',userId:req.user.userId})
})
module.exports=router