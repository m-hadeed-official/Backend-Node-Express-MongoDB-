import productModel from "../models/productModel.js";


export const getUser = (req , res )=>{
    const {Id} = req.params;

    
    try{
      const foundProduct = productModel.findOne({_id : Id})

        res.json({
            message : "product created successfully",
            success : true,
            data : foundProduct
        })
        
        
    }catch(error){
        res.json({
            message : "error finding product",
            error,
            success : false
        })
    }


}