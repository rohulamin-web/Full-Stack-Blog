import dotenv from "dotenv";
dotenv.config();
const envVarsFn = () => {
    const requiredEnvVars = [
        "PORT"
    ];
    requiredEnvVars.forEach((kay) => {
        if (!process.env[kay]) {
            throw new Error(`Massing required environment variable ${kay}`);
        }
    });
    return {
        PORT: process.env.PORT,
    };
};
export const envVars = envVarsFn();
//# sourceMappingURL=env.js.map