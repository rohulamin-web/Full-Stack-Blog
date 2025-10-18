import type { Request, Response } from "express";
import { User } from "../user/user.model.js";
import type { IAuth} from "./auth.interface.js"
import bcrypt from "bcryptjs";
import jwt, { type JwtPayload } from "jsonwebtoken"
import nodemailer from "nodemailer"
import { createAccessToken, createShortAccessToken, verifyAccessToken } from "../../utils/accessToken.js";
import { generateOTP } from "../../utils/generateOTP.js";
import { email } from "zod";
import { encryptPassword } from "../../utils/password.js";
import { envVars } from "../../config/env.js";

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

const sendOtp = async (req:Request, res:Response) => {
 
    const user = await User.findOne({email: req.body.email});
    const otp = generateOTP();

    if(!user){
         res.status(401).json({
        status: "error",
        message: "user doesn't exist"
    })
    }
 
    // send Email to this user

    const updateUser = await User.updateOne(
        {email: user?.email},
         { $set: { otp } },
    )

    const accessToken = createShortAccessToken({
        email: user?.email,
    })



      const transporter = nodemailer.createTransport({
        host: envVars.EMAIL.SMTP_HOST,
        port: envVars.EMAIL.SMTP_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
            user:envVars.EMAIL.SMTP_USERNAME,
            pass: envVars.EMAIL.SMTP_PASS,
        },
        } as nodemailer. TransportOptions);


      const info = await transporter.sendMail({
        from: 'rohulamin5462@gmail.com',
        to: "dev.rohulamin@gmail.com",
        subject: "Reset password OTP",
        // text: "Hello world?", // plain‑text body
        html: `<b>Your otp is ${otp}?</b>`, // HTML body
    });

  console.log("Message sent:", info.messageId);



  res.cookie ("accessToken", accessToken, {
      httpOnly:true,
      secure: false
  })


}

const verifyOtp = async (req:Request, res:Response) => {
 
    const isAccessToken = req.cookies.accessToken;

    if(!isAccessToken) {
    res.status(401).json({
        status: "error",
        message: "Invalid User"
    })
 }

 const isVerified = verifyAccessToken(isAccessToken)

 if(!isVerified){
      res.status(401).json({
        status: "error",
        message: "Unauthorize User"
    })
 }

    const user = await User.findOne({email: (isVerified as JwtPayload).email});

    if(!user){
         res.status(401).json({
        status: "error",
        message: "user doesn't exist",
        text: isVerified

    })
    }

    if(user?.otp != req.body.otp){
        res.status(401).json({
            status: "error",
            message: "OTP dose not match"
    })
    }
 
   const tokenPayload = {
    name: user?.name,
    email: user?.email,
    role: user?.role,
    avatar: user?.avatar,
     isVerified:user?.isVerified,
    isPremium:user?.isPremium
     
   }

   const accessToken = createAccessToken(tokenPayload)

  res.cookie ("accessToken", accessToken, {
      httpOnly:true,
      secure: false
  })


}


const updatePassword = async (req: Request, res: Response) => {

    const isAccessToken = req.cookies.accessToken;

    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "Invalid User"
        })
    }

    const isVerified = verifyAccessToken(isAccessToken)

    if (!isVerified) {
        res.status(401).json({
            status: "error",
            message: "Unauthorize user"
        })
    }

    const user = await User.findOne({ email: (isVerified as JwtPayload).email });

    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user doesn't exist",
        })
    }

    await User.findByIdAndUpdate(user?._id, {
        password: await encryptPassword(req.body.password),
        otp: null
    })

    res.clearCookie("accessToken");


}



export const AuthServices = {
    login,
    me,
    sendOtp,
    verifyOtp,
    updatePassword
}