import { ratelimit } from "./ratelimit.js";
export const rateMiddle = async(req,res,next)=>{

    const identifier=req.ip;
    const {success,limit,reset,remaining}= await ratelimit.limit(identifier);
    if(!success){
        return res.status(429).send({message:"too many attempts try later",limit,reset,remaining})
    }
    next();
}  