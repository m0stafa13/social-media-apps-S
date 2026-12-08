// import { ZodError, ZodType } from "zod"
// import express from 'express';
// import { BadRequestException } from '../Exception/error.exception';



//! // validation key will be key of Request (body or params or ...)
// type ValidationKey = keyof express.Request
//! // schema shape will be part of  validation key     
// type ValidationSchema = Partial<Record<ValidationKey, ZodType>>

//! // validation  function 
// export const validation = (schema: ValidationSchema) => {
// !1    // as middleware
//     return ((req: express.Request, res: express.Response, next: express.NextFunction) => {
//         let validationError: { key: ValidationKey, issue: ZodError["issues"] }[] = []
// !        // type of req i will validate on it ={ b ody or param q }
//         for (const key of Object.keys(schema) as ValidationKey[]) {
//             if (!schema[key]) {
//                 continue
//             }
//             const value = schema[key].safeParse(req[key])
//             if (!value.success) {
//                 validationError.push({ key, issue: value.error.issues })
//             }
//         }
//         if (validationError.length > 0) {
//             throw new BadRequestException("validation error", validationError)
//         }
//         next()
//     })
// }



// import express from 'express';
// import { ZodError, ZodType } from 'zod';
// import { BadRequestException } from '../Exception/error.exception';


// type ValidationKey = keyof express.Request
// type ValidationSchema = Partial<Record<ValidationKey, ZodType>>

// export const validation = (schema: ValidationSchema) => {
//     return ((req: express.Request, res: express.Response, next: express.NextFunction) => {
//         const validationError: { key: ValidationKey, issue: ZodError["issues"] }[] = []
//         for (const key of Object.keys(schema) as ValidationKey[]) {
//             if (!schema[key]) {
//                 continue
//             }
//             const value = schema[key].safeParse(req[key])
//             if (!value.success) {
//                 validationError.push({ key, issue: value.error.issues })
//             }

//         }
//         if (validationError.length > 0) {
//             throw new BadRequestException("Validation error", validationError)
//         }
//         next()
//     })
// }
// import express from 'express';
// import { ZodError, ZodType } from 'zod';
// import { BadRequestException } from '../Exception/error.exception';


// type ValidationKey = keyof express.Request
// type ValidationSchema = Partial<Record<ValidationKey, ZodType>>


// export const validation = (schema: ValidationSchema) => {
//     return ((req: express.Request, res: express.Response, next: express.NextFunction) => {
//         const validationErrors: { key: ValidationKey, issue: ZodError["issues"] }[] = []
//         for (const key of Object.keys(schema) as ValidationKey[]) {
//             if (!schema[key]) {
//                 continue
//             }
//             const check = schema[key].safeParse(req[key])
//             if (!check.success) {
//                 validationErrors.push({ key, issue: check.error.issues })
//             }
//             if (validationErrors.length > 0) {
//                 throw new BadRequestException("ValidationError", validationErrors)
//             }
//             next()
//         }
//     })
// }



//working
// import { ZodError, ZodType } from "zod"
// import express from 'express';
// import { BadRequestException } from "../Exception/error.exception";


// type ValidationKey = keyof express.Request
// type ValidationSchema = Partial<Record<ValidationKey, ZodType>>
// export const validation = (schema: ValidationSchema) => {
//     return ((req: express.Request, res: express.Response, next: express.NextFunction) => {
//         const validationError: { key: ValidationKey, issue: ZodError["issues"] }[] = []
//         for (const key of Object.keys(schema) as ValidationKey[]) {
//             if (!schema[key]) {
//                 continue
//             }
//             let value = schema[key].safeParse(req[key])
//             if (!value.success) {
//                 validationError.push({ key, issue: value.error.issues })
//             }
//         }
//         if (validationError.length > 0) {
//             throw new BadRequestException("validation error ", validationError)
//         }
//         next()
//     })
// }



import express from 'express';
import { ZodError, ZodType } from 'zod';
import { BadRequestException } from '../Exception/error.exception';



type ValidationKey = keyof express.Request
type ValidationSchema = Partial<Record<ValidationKey, ZodType>>
export const validation = (schema: ValidationSchema) => {
    return ((req: express.Request, res: express.Response, next: express.NextFunction) => {
        let validationErrors: { key: ValidationKey, issue: ZodError["issues"] }[] = []
        for (const key of Object.keys(schema) as ValidationKey[]) {
            if (!schema[key]) {
                continue
            }
            const checking = schema[key].safeParse(req[key])
            if (!checking.success) {
                validationErrors.push({ key, issue: checking.error.issues })
            }
            if (validationErrors.length > 0) {
                throw new BadRequestException("Validation error", validationErrors)
            }
            next()
        }
    })
}

// import express from "express"
// import { keyof, validate, ZodError, ZodType } from "zod"
// import { BadRequestException } from "../Exception/error.exception"

// type ValidationKey = keyof express.Request
// type ValidationSchema = Partial<Record<ValidationKey, ZodType>>

// export const validation = (schema: ValidationSchema) => {
//     return ((req: express.Request, res: express.Response, next: express.NextFunction) => {
//         let validationErrors: { key: ValidationKey, issue: ZodError["issues"] }[] = []
//         for (const key of Object.keys(schema) as ValidationKey[]) {
//             if (!schema[key]) {
//                 continue
//             }
//             let validate = schema[key].safeParse(req[key])
//             if (!validate.success) {
//                 validationErrors.push({ key, issue: validate.error.issues })
//             }
//         }
//         if (validationErrors.length > 0) {
//             throw new BadRequestException("Validation Error", validationErrors)
//         }
//         next()
//     })
// }