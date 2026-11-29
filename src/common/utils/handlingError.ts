import express from "express"
export interface IError extends Error {
    status: number
}
export const globalHandlingError = (err: IError, req: express.Request, res: express.Response, next: express.NextFunction) => {
    let status = err.status || 500
    res.status(status).json({
        message: err.message,
        stack: err.stack,
        cause: err.cause
    })

}