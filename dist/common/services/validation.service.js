"use strict";
// import { ZodError, ZodType } from "zod"
// import express from 'express';
// import { BadRequestException } from '../Exception/error.exception';
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const error_exception_1 = require("../Exception/error.exception");
const validation = (schema) => {
    return ((req, res, next) => {
        const validationError = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key]) {
                continue;
            }
            const value = schema[key].safeParse(req[key]);
            if (!value.success) {
                validationError.push({ key, issue: value.error.issues });
            }
        }
        if (validationError.length > 0) {
            throw new error_exception_1.BadRequestException("Validation error", validationError);
        }
        next();
    });
};
exports.validation = validation;
//# sourceMappingURL=validation.service.js.map