import { Router } from "express";
import { UserRoute } from "../modules/user/user.route.js";
import { AuthRoute } from "../modules/auth/auth.route.js";



const router = Router();

interface IRoute {
    path:string;
    route:Router
}

const routerList:IRoute[] = [
    {
        path:"/user",
        route:UserRoute
    },

     {
        path:"/auth",
        route:AuthRoute
    }
]


routerList.forEach(route =>{
    router.use(route.path, route.route)
})

export default router