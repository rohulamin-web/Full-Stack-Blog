import { Router } from "express";
import { UserController } from "./user.controller.js";
import { createUserValidation } from "./user.validation.js";
import { validationCheck } from "../../maddleware/ValidationCheck.js";
const router = Router();
router.get("/all-users", UserController.getUsers);
router.post("/create-users", validationCheck(createUserValidation), UserController.createUsers);
export const UserRoute = router;
const err = [
    {
        path: "name",
        message: "Password must be at least 3 characters long",
    },
    {
        path: "password",
        message: "Password must be at least 3 characters long",
    }
];
//# sourceMappingURL=user.route.js.map