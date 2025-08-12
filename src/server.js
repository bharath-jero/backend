import express, { json } from "express";
import dotenv from 'dotenv';
dotenv.config();
import connectdb from "./models/connection.js";
import router from "./routes/notesRoutes.js";
import { rateMiddle } from "./middlewares/ratelimitmiddleware.js";

const app=express();
app.use(express.json());
app.use("/api/notes",rateMiddle,router)






connectdb()
.then(()=>{

    app.listen(process.env.PORT,()=>{
        console.log("connected server")
    })
})



