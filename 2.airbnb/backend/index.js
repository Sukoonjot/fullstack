import dotenv from "dotenv"
dotenv.config()
import express from "express"

import connectDB from "./config/db.js"
import cookieParser from "cookie-parser"
import authRouter from "./routes/auth.route.js"

let port = process.env.PORT
let app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)

app.listen(port,()=>{
    connectDB();
    console.log("server started")

})