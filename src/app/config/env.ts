import dotenv from "dotenv"
dotenv.config()

type EnvType ={
    PORT: string;
    DB_URL:string;
}

const envVarsFn = ():EnvType=>{
  const requiredEnvVars:string [] = [
    "PORT",
    "DB_URL"
    
  ];

  requiredEnvVars.forEach((kay:string)=> {
    if(!process.env[kay]){
        throw new Error(`Massing required environment variable ${kay}`);
        
    }
  })
return {
    PORT: process.env.PORT as string,
    DB_URL: process.env.DB_URL as string,
}
}


export const envVars = envVarsFn();
