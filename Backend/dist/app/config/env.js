import dotenv from "dotenv";
dotenv.config();
const envVarsFn = () => {
    const requiredEnvVars = [
        "PORT",
        "DB_URL",
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USERNAME",
        "SMTP_PASS"
    ];
    requiredEnvVars.forEach((kay) => {
        if (!process.env[kay]) {
            throw new Error(`Massing required environment variable ${kay}`);
        }
    });
    return {
        PORT: process.env.PORT,
        DB_URL: process.env.DB_URL,
        EMAIL: {
            SMTP_HOST: process.env.SMTP_HOST,
            SMTP_PORT: process.env.SMTP_PORT,
            SMTP_USERNAME: process.env.SMTP_USERNAME,
            SMTP_PASS: process.env.SMTP_PASS,
        }
    };
};
export const envVars = envVarsFn();
//# sourceMappingURL=env.js.map