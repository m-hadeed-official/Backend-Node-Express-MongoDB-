import { users } from "./constants/users.js";
import express from "express"
const app = express()


app.use(express.json())

app.use((req,res,next) =>{
    console.log("first middleware called");
    next()
})

app.use((req,res,next) =>{
    console.log("second middleware called");
    next()
})


app.get("/log" , (req , res , next) =>{
    console.log("actual function called");
    res.json({this : "this"})
    next()
})

app.use((req,res,next) =>{
    console.log("third middleware called");
    next()
})



app.listen(3000,()=>{
    console.log("live at http://localhost:3000");
    
})