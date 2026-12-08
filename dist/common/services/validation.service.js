"use strict";
// import { ZodError, ZodType } from "zod"
// import express from 'express';
// import { BadRequestException } from '../Exception/error.exception';
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const error_exception_1 = require("../Exception/error.exception");
const validation = (schema) => {
    return ((req, res, next) => {
        let validationErrors = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key]) {
                continue;
            }
            const checking = schema[key].safeParse(req[key]);
            if (!checking.success) {
                validationErrors.push({ key, issue: checking.error.issues });
            }
            if (validationErrors.length > 0) {
                throw new error_exception_1.BadRequestException("Validation error", validationErrors);
            }
            next();
        }
    });
};
exports.validation = validation;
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
//# sourceMappingURL=validation.service.js.map