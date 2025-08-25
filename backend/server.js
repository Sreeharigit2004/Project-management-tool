require('dotenv').config()
const mongoose = require('mongoose')
const express = require('express')
const cors=require('cors')

const app=express()
app.use(cors())
app.use(express.json())
const port=3000
const env = process.env


mongoose.connect(process.env.CONNECTION_STRING_COMPASS)
.then(()=>{
    console.log('Connected to MongoDB');
})
.catch((err)=>console.log(err));

app.use('/auth',require('./routes/auth'))
app.use('/protected',require('./routes/protected'))

app.use('/task', require('./routes/task'))

app.use('/admin', require('./routes/admin'))


app.get('/',(req,res)=>{
    res.send("Hello Server")
})

app.listen(port,()=>{
    console.log("Server running on port",port)
})