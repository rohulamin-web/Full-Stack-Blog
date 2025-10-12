import type { Request, Response } from "express";
import { User } from "../user/user.model.js";
import type { IAuth} from "./auth.interface.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { createAccessToken, verifyAccessToken } from "../../utils/accessToken.js";

const login = async (payload: IAuth, res: Response) =>{
    const {email, password} = payload;

    const isUserExist = await User.findOne({email})

    if(!isUserExist) {
        // throw new Error ("user doesn't exist")
         res.status(404).json({
            status: "error",
            // message: "user doesn't exist"
            message: "email doesn't exist"
        })
    }

    const isPasswordMatch = await bcrypt.compare(password,(isUserExist?.password as string));
    if(!isPasswordMatch){
         res.status(404).json({
            status: "error",
            // message: "user doesn't exist"
            message: "password doesn't exist"
        })
    }

    const tokenPayload = {
        name: isUserExist?.name,
        email:isUserExist?.email,
        avatar:isUserExist?.avatar,
        isVerified:isUserExist?.isVerified,
        isPremium:isUserExist?.isPremium
    }
      
    const accessToken = createAccessToken(tokenPayload)


  res.cookie ("accessToken", accessToken, {
      httpOnly:true,
      secure: false
  })

    return {
         accessToken,
    }
}


const me = async (req:Request, res:Response) => {
 const isAccessToken = req.cookies.accessToken;

 if(!isAccessToken) {
    res.status(401).json({
        status: "error",
        message: "user is not logged in"
    })
 }

 const isVerified = verifyAccessToken(isAccessToken)
 
 return isVerified
 

}


export const AuthServices = {
    login,
    me
}