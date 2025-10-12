import type { NextFunction, Request, Response } from "express";
import type { AnyZodObject } from "zod/v3";

export const validationCheck = (schema: any)=>{
    return async(req:Request, res:Response, next:NextFunction) =>{

      req.body = await schema.parseAsync(req.body); 
      
        next()
        

}
}