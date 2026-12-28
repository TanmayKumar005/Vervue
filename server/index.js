import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/connectDb.js"
import cookieParser from "cookie-parser"
dotenv.config()
import cors from "cors"
import authRouter from "./routes/auth_route.js"
import userRouter from "./routes/user_route.js"

const app = express()
app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}))

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth" , authRouter)
app.use("/api/user", userRouter)

const PORT = process.env.PORT
app.listen(PORT, ()=>{
    console.log(`Server on port ${PORT}`)
    connectDb()
})