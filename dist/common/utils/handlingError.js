"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalHandlingError = void 0;
const globalHandlingError = (err, req, res, next) => {
    let status = err.status || 500;
    res.status(status).json({
        message: err.message,
        stack: err.stack,
        cause: err.cause
    });
};
exports.globalHandlingError = globalHandlingError;
//# sourceMappingURL=handlingError.js.map