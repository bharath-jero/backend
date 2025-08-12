import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';

const uri=process.env.MONGO_URI
const connectdb=async ()=>{

    try{
        await mongoose.connect(uri,{
        });
        console.log("connected to db")
    }
    catch(err){
        console.log("err",err)
            process.exit(1)
    }
}
export default connectdb;