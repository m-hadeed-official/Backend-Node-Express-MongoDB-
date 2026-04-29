import { Router } from "express";
import { createUser } from "../controllers/createUser.js";
import { getUser } from "../controllers/getProduct.js";


const route = Router()

route.post("/create" , createUser );
route.get("/get/:Id" , getUser );



export default route