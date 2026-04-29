
import { Router } from "express";
import { signIn, signUp } from "../controller/signAuth.js";

const route = Router()

route.post("/signup" , signUp)
route.get("/signin" , signIn)

export default route