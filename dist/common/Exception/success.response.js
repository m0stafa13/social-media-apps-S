"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuccessResponse = void 0;
const SuccessResponse = ({ res, message = "Ok", status = 200, data }) => {
    res.status(status).json({
        message: message,
        data
    });
};
exports.SuccessResponse = SuccessResponse;
//# sourceMappingURL=success.response.js.map