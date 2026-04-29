import express from 'express'
import mongoose from 'mongoose'
import {config} from 'dotenv'

const app = express()

config()

const connection = async ()=>{
    try{
        const conn = mongoose.connect(process.env.MONGO_URL);
        console.log("connected to mongo DB" )
    }catch(error){
        console.error(error)
    }
}
connection()






app.listen(7000, ()=>{
    console.log("server Live at : http://localhost:7000");
    
})