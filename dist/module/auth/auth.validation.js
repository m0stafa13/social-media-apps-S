"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signUpSchema = void 0;
const zod_1 = __importDefault(require("zod"));
// sign up schema 
exports.signUpSchema = {
    body: zod_1.default.object({
        name: zod_1.default.string().min(3).max(20),
        email: zod_1.default.email(),
        password: zod_1.default.string().min(6).max(15),
        confirmPassword: zod_1.default.string().min(6).max(15)
    }).superRefine((data, ctx) => {
        if (data.password != data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                message: "password and confirm password is not match",
                path: ["confirm password"]
            });
        }
    })
    // *using refine only 
    // .refine((e) => {
    //         return e.password == e.confirmPassword
    //     })
    //*if i want add another validation on same api ,
    // params: z.object({
    //     id: z.string()
    // })
};
//# sourceMappingURL=auth.validation.js.map