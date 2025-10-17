
import Login from "@/pages/auth/Login";
import ResetPassword from "@/pages/auth/ResetPassword";
import SendOtp from "@/pages/auth/SendOtp";
import SignUp from "@/pages/auth/SignUp";
import Contract from "@/pages/contract/Contract";
import HomePage from "@/components/pages/home";

import { createBrowserRouter } from "react-router";
import Post from "@/components/module/blog/post";
import AppLayout from "@/components/layout/AppLayout";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { WithAuth } from "@/utils/withAuth";
import logout from "@/pages/auth/Logout";
import VerifyOtp from "@/pages/auth/verifyOtp";


const router = createBrowserRouter([
    {
        path: "/",
        Component:AppLayout,
        children:[
            {
              index:true,
              Component:HomePage
            },
            {
                path:"/post/:slug",
                Component:Post
            },
            {
                path:"/contract",
                Component:Contract
            },
            {
                path:"/login",
                Component:Login
            },
             {
                path:"/logout",
                Component:logout
            },
            {
                path:"/sign-up",
                Component:SignUp
            },
            {
                path:"/send-otp",
                Component:SendOtp
            },
             {
                path:"/verify-otp",
                Component:VerifyOtp
            },
            {
                path:"/reset-password",
                Component:ResetPassword
            }
        ],
    },
    {
        path:"/me",
        Component:WithAuth (DashboardLayout),
    }
])

export default router