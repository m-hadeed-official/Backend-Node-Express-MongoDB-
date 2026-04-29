import jwt  from "jsonwebtoken"
import { users } from "../database/users.js"

export const authorizeUser = (req , res, next)=>{
    const token = req.headers.authorization?.split(" ")[1]
    
    if(!token){
         res.json({
            message : "token doesnt exist",
            success: false
        })
        return
    }

    const userDetails = jwt.verify(token , "daljkfew04kj5fuo9jfj904")
    console.log(userDetails);
    
    
    
    
    const foundUser =  users.find(element=> userDetails.email == element.email)
    console.log(foundUser);
    
    if (foundUser) {
        req.user = foundUser;
        next();
        return
    }else{
        res.json({
            message : "cannot find user while authorization",
            success : false
        })
    } 
}