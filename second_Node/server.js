import express from "express";
import { log } from "node:console";

const app = express()

app.get("/" , (req , res , next) =>{
    try{
        const a = 6;
        throw  new Error ("there was an error");
        res.send("no error")
    }
    catch(error){
        
        next(error)
    }
})


app.use((error ,req , res , next)=>{
    
    res.send(error)
    
})





app.listen(3000, ()=>{
    log("http://localhost:3000")
})