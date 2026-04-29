
import { Router } from "express";
import { deleteUser, showProfile } from "../controller/users.js";

const route = Router()

route.get("/profile" , showProfile)

route.delete( "/deleteUser", deleteUser )

export default route