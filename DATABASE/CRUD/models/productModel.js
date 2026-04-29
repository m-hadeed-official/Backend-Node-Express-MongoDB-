import mongoose, { Schema } from "mongoose";

const productSchema = {
    title : {
        type : String,
        required : true,
    },
    description : {
        type : String,
        required : true
    },
    price : {
        type : String,
        required : true
    },
    vendorId : {
        type : String,
        required : true
    } 
}

const productModel = mongoose.model( "productModel" ,productSchema)

export default productModel