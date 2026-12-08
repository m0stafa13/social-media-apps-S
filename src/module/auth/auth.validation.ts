import z from "zod"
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
export const loginSchema = {
    body: z.object({
        email: z.email(),
        password: z.string().min(7).max(16)
    })
}
// *sign up schema 
export const signUpSchema = {
    body: z.object({
        name: z.string().min(3).max(20),
        email: z.email(),
        password: z.string().min(7).max(16),
        age: z.coerce.number().min(12).max(80),
        confirmPassword: z.string().min(7).max(16),
        phone: z.string()
    }).superRefine((data, ctx) => {
        if (data.password != data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                message: "confirm password is not match to password",
                path: ["confirm password"]
            })
        }
    })
}

// *get user by id
