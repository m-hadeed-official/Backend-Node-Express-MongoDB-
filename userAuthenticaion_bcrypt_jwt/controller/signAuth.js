import { users } from "../database/users.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const signUp = async (req , res)=>{

    const {name, email , password , role} = req.body

    const foundUser = users.find(user=>user.email == email);

   
    
    if(!foundUser){
        const hashPassword = await bcrypt.hash(password , 10);
        const id = new Date()
        const newUser = {
            id,
            name,
            role,
            email,
            hashPassword
        }

        const token = jwt.sign(newUser , "daljkfew04kj5fuo9jfj904" )

        users.push(newUser)

        const {hashPassword : pass , ...rest} = newUser

        res.status(200).json({
            message:"Logged in successfully",
            success:true,
            data:{
                ...rest , token
            }
        })
    }
     else{
        res.status(404).json({
            message:"user already exist",
            success:false
        })
    }

}

export const signIn = async (req , res)=>{
    const {name , email , password} = req.body

    const foundUser = users.find(user=>user.email == email);

    if(!foundUser){
        res.status(404).json({
            message:"user not found",
            success:false
        })
        return;
    }
    
    const passwordMatch = await bcrypt.compare(password , foundUser.hashPassword)

    if(!passwordMatch){
        res.status(401).json({
            message:"Invalid credentials",
            success:false
        })
    }else{
        
       
        

        const token = jwt.sign(foundUser , "daljkfew04kj5fuo9jfj904" )
        const {hashPassword , ...rest} = foundUser
        res.status(200).json({
            message:"Logged in successfully",
            success:true,
            data:{
                ...rest , token
            }
        })
    }

}