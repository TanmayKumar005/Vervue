import mongoose from "mongoose";


const connectDb = async () =>{
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("DB Connected")
    }
    catch(err){
        console.log(`Error : ${err}`)

    }
}
export default connectDb