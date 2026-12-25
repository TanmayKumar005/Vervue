import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/connectDb.js"
dotenv.config()

const app = express()

const PORT = process.env.PORT

app.get("/", (req,res)=>{
    return res.json({message:"Server is running"})
})

app.listen(PORT, ()=>{
    console.log(`Server on port ${PORT}`)
    connectDb()
})