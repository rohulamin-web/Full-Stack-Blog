import type { Response } from "express";
import { User } from "../user/user.model.js";
import type { IAuth} from "./auth.interface.js"
import bcrypt from "bcryptjs";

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

    const loginUser = {
        name: isUserExist?.name,
        email:isUserExist?.email,
        avatar:isUserExist?.avatar,
        isVerified:isUserExist?.isVerified,
        isPremium:isUserExist?.isPremium
    }



    return loginUser

}



export const AuthServices = {
    login
}