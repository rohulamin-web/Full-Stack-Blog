import { User } from "../user/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createAccessToken, createShortAccessToken, verifyAccessToken } from "../../utils/accessToken.js";
import { generateOTP } from "../../utils/generateOTP.js";
import { email } from "zod";
const login = async (payload, res) => {
    const { email, password } = payload;
    const isUserExist = await User.findOne({ email });
    if (!isUserExist) {
        // throw new Error ("user doesn't exist")
        res.status(404).json({
            status: "error",
            // message: "user doesn't exist"
            message: "email doesn't exist"
        });
    }
    const isPasswordMatch = await bcrypt.compare(password, isUserExist?.password);
    if (!isPasswordMatch) {
        res.status(404).json({
            status: "error",
            // message: "user doesn't exist"
            message: "password doesn't exist"
        });
    }
    const tokenPayload = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium
    };
    const accessToken = createAccessToken(tokenPayload);
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false
    });
    return {
        accessToken,
    };
};
const me = async (req, res) => {
    const isAccessToken = req.cookies.accessToken;
    if (!isAccessToken) {
        res.status(401).json({
            status: "error",
            message: "user is not logged in"
        });
    }
    const isVerified = verifyAccessToken(isAccessToken);
    return isVerified;
};
const sendOtp = async (req, res) => {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
        res.status(401).json({
            status: "error",
            message: "user doesn't exist"
        });
    }
    // send Email to this user
    const updateUser = await User.updateOne({ email: user?.email }, { $set: { otp: generateOTP() } });
    const accessToken = createShortAccessToken({
        email: user?.email,
    });
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false
    });
};
export const AuthServices = {
    login,
    me,
    sendOtp
};
//# sourceMappingURL=auth.services.js.map