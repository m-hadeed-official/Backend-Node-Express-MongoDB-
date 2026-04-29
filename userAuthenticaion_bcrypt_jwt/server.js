import express from "express"
import signRoute from "./routes/sign.js"
import userRoute from "./routes/userRoutes.js"
import { authorizeUser } from "./middleware/authorize.js"
import { authenticateUser } from "./middleware/authenticate.js"
import rateLimit from "express-rate-limit"


const app = express()
const limit = rateLimit({
    max: 5,
    windowMs: 1 * 60 * 1000,
    message: "too many attempts"
})

app.use(express.json())

app.use("/auth" ,limit,signRoute );


app.use("/user" ,authorizeUser,authenticateUser,userRoute );


app.listen(3000 , ()=>{
    console.log("Live at http://localhost:3000");
    
})