import express from 'express';
import { ZodType } from 'zod';
type ValidationKey = keyof express.Request;
type ValidationSchema = Partial<Record<ValidationKey, ZodType>>;
export declare const validation: (schema: ValidationSchema) => (req: express.Request, res: express.Response, next: express.NextFunction) => void;
export {};
//# sourceMappingURL=validation.service.d.ts.map