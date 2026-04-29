import productModel from "../models/productModel.js";


export const createUser = (req , res )=>{
    const {title , description , price , vendorId} = req.body;

    const userData = {title , description , price , vendorId}
    try{
         productModel.create(userData);

        res.json({
            message : "product created successfully",
            success : true,
            data : userData
        })
        
        
    }catch(error){
        res.json({
            message : "error creating product",
            error,
            success : false
        })
    }


}