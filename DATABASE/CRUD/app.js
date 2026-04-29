import express from "express"
import {config} from "dotenv"
import { connectMongoose } from "./DbConnection/connectMongooseDB.js" 
import productRoute from "./routes/productRoutes.js" 

const app = express()

// dotenv config
config()

// req to json
app.use(express.json())



// connect to database
connectMongoose()


app.use("/products" , productRoute)






app.listen(process.env.PORT , ()=>{
    console.log(`app is live at http://localhost:${process.env.PORT}`);
    
})