"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = void 0;
const zod_1 = __importDefault(require("zod"));
// sign up schema
// export const signUpSchema = {
//     body: z.object({
//         name: z.string().min(3).max(20),
//         email: z.email(),
//         password: z.string().min(6).max(15),
//         confirmPassword: z.string().min(6).max(15)
//     }).superRefine((data, ctx) => {
//         if (data.password != data.confirmPassword) {
//             ctx.addIssue({
//                 code: "custom",
//                 message: "password and confirm password is not match",
//                 path: ["confirm password"]
//             })
//         }
//     })
// *using refine only
// .refine((e) => {
//         return e.password == e.confirmPassword
//     })
//*if i want add another validation on same api ,
// params: z.object({
//     id: z.string()
// })
//}
//* start main program 
exports.loginSchema = {
    body: zod_1.default.object({
        email: zod_1.default.email(),
        password: zod_1.default.string().min(7).max(16)
    })
};
//# sourceMappingURL=auth.validation.js.map