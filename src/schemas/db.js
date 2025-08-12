import mongoose from "mongoose";

const Note=mongoose.Schema({

    title:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:true
    },
},{timestamps:true})

const note = mongoose.model("note",Note);
export default note