import dotenv from "dotenv"
dotenv.config()

type EnvType ={
    PORT: string;
    DB_URL:string;
    EMAIL: {
      SMTP_HOST:string;
      SMTP_PORT:string;
      SMTP_USERNAME:string;
      SMTP_PASS:string;
    }
}

const envVarsFn = ():EnvType=>{
  const requiredEnvVars:string [] = [
    "PORT",
    "DB_URL",
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_USERNAME",
    "SMTP_PASS"
    
  ];

  requiredEnvVars.forEach((kay:string)=> {
    if(!process.env[kay]){
        throw new Error(`Massing required environment variable ${kay}`);
        
    }
  })
return {
    PORT: process.env.PORT as string,
    DB_URL: process.env.DB_URL as string,
    EMAIL:{
      SMTP_HOST: process.env.SMTP_HOST as string,
      SMTP_PORT: process.env.SMTP_PORT as string,
      SMTP_USERNAME: process.env.SMTP_USERNAME as string,
      SMTP_PASS: process.env.SMTP_PASS as string,
   }
}
}


export const envVars = envVarsFn();
