const express = require('express')

const app = express();


//Order of routes matters, if "/" is first route, then /test, /test/xyz will show "Hello User"
//if /test is first and /test/xyz is second, then /test/xyz will show "Hello Test"
app.use("/test/xyz", (req,res)=>{
    res.send("Hello xyz!!!!")
})

//app.use() will match all HTTP methods, so it will work same for all HTTP method, test in postman
//by just changing the method of api, it will work fine
app.use("/test", (req,res)=>{
    res.send("Hello Test!!!!")
})

//It is bound to GET method, try changing method to POST inpostman for this api, it will give error
app.get("/user", (req,res)=>{
    // res.send("User info fetched")
    res.send({firstName:"Preeti", lastName:'Rokade'})
})

app.post("/user", (req,res)=>{
    res.send("User info saved in database")
})
// app.use("/", (req,res)=>{
//     res.send("Hello USer!!!!")
// })


app.listen(3000,()=>{
    console.log("Listening at port 3000")
})