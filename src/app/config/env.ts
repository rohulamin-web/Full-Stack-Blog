import dotenv from "dotenv"
dotenv.config()

type EnvType ={
    PORT: string
}

const envVarsFn = ():EnvType=>{
  const requiredEnvVars:string [] = [
    "PORT"
  ];

  requiredEnvVars.forEach((kay:string)=> {
    if(!process.env[kay]){
        throw new Error(`Massing required environment variable ${kay}`);
        
    }
  })
return {
    PORT: process.env.PORT as string,
}
}


export const envVars = envVarsFn();
