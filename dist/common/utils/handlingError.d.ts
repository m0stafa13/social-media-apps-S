import express from "express";
export interface IError extends Error {
    status: number;
}
export declare const globalHandlingError: (err: IError, req: express.Request, res: express.Response, next: express.NextFunction) => void;
//# sourceMappingURL=handlingError.d.ts.map