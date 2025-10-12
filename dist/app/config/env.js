import dotenv from "dotenv";
dotenv.config();
const envVarsFn = () => {
    const requiredEnvVars = [
        "PORT",
        "DB_URL"
    ];
    requiredEnvVars.forEach((kay) => {
        if (!process.env[kay]) {
            throw new Error(`Massing required environment variable ${kay}`);
        }
    });
    return {
        PORT: process.env.PORT,
        DB_URL: process.env.DB_URL,
    };
};
export const envVars = envVarsFn();
//# sourceMappingURL=env.js.map