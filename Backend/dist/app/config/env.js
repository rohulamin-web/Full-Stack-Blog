import dotenv from "dotenv";
dotenv.config();
const envVarsFn = () => {
    const requiredEnvVars = [
        "PORT",
        "DB_URL",
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USERNAME",
        "SMTP_PASS",
        "PAYMENT_BACKEND_SUCCESS_URL",
        "PAYMENT_BACKEND_FAIL_URL",
        "PAYMENT_BACKEND_CANCEL_URL"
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
        },
        PAYMENT: {
            PAYMENT_BACKEND_SUCCESS_URL: process.env.PAYMENT_BACKEND_SUCCESS_URL,
            PAYMENT_BACKEND_FAIL_URL: process.env.PAYMENT_BACKEND_FAIL_URL,
            PAYMENT_BACKEND_CANCEL_URL: process.env.PAYMENT_BACKEND_CANCEL_URL,
        }
    };
};
export const envVars = envVarsFn();
//# sourceMappingURL=env.js.map