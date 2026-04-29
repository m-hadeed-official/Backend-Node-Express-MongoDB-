import mongoose from "mongoose";
import {config} from "dotenv"

config()



 export const connectMongoose = async ()=> { 

    try{

        const connection = await mongoose.connect(process.env.MONGOOSE_URL);

        console.log("database connected sucessfully");
        
    }catch(error){

        const logErr = {
            message : "error during connection to database",
            error
        };
        console.log(logErr);
        
    }
}








