"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const error_exception_1 = require("../Exception/error.exception");
const config_service_1 = require("../../config/config.service");
const auth = (req, res, next) => {
    if (!req.headers.authorization) {
        throw new error_exception_1.NotFoundException("Token is not found");
    }
    let [flag, token] = req.headers.authorization.split(" ");
    if (!token) {
        throw new error_exception_1.NotFoundException("Token is not found");
    }
    switch (flag) {
        case "Bearer":
            let { aud } = jsonwebtoken_1.default.decode(token);
            let signature;
            switch (aud) {
                case "admin":
                    signature = config_service_1.env.adminSignature;
                    break;
                default:
                    // user case
                    signature = config_service_1.env.userSignature;
                    break;
            }
            //verify using signature if admin or user 
            let decodedData = jsonwebtoken_1.default.verify(token, signature);
            if (decodedData) {
                req.userId = decodedData.id;
                next();
            }
            else {
                throw new error_exception_1.BadRequestException("Invalid token");
            }
            break;
    }
};
exports.auth = auth;
//# sourceMappingURL=auth.middleware.js.map