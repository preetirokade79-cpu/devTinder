const express = require('express')

const app = express();

app.use("/test", (req,res)=>{
    res.send("Hello Test!!!!")
})

app.use("/", (req,res)=>{
    res.send("Hello USer!!!!")
})
app.listen(3000,()=>{
    console.log("Listening at port 3000")
})