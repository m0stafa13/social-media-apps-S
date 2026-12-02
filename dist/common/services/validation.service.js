"use strict";
// import { ZodError, ZodType } from "zod"
// import express from 'express';
// import { BadRequestException } from '../Exception/error.exception';
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const error_exception_1 = require("../Exception/error.exception");
const validation = (schema) => {
    return ((req, res, next) => {
        const validationErrors = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key]) {
                continue;
            }
            const check = schema[key].safeParse(req[key]);
            if (!check.success) {
                validationErrors.push({ key, issue: check.error.issues });
            }
            if (validationErrors.length > 0) {
                throw new error_exception_1.BadRequestException("ValidationError", validationErrors);
            }
            next();
        }
    });
};
exports.validation = validation;
//# sourceMappingURL=validation.service.js.map