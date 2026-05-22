const express = require('express');
const app = express();

app.get("/",(req,res)=>{
    res.send("Docker container is listening correctly")
    console.log("Docker is running , this is root page");  
})

app.get("/home",(req,res)=>{
    res.send("Docker conatiner is listening at home page")
    console.log("This is docker's home page "); 
})

app.listen("8080",()=>{
    console.log("Server is listening");
       
})
