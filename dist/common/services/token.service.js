"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAccessTokenFromRefreshToken = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_service_1 = require("../../config/config.service");
const error_exception_1 = require("../Exception/error.exception");
const generateToken = (user) => {
    let signature;
    let refreshSignature;
    let role;
    switch (user.role) {
        case 1: // admin case 
            signature = config_service_1.env.adminSignature;
            refreshSignature = config_service_1.env.adminRefreshSignature;
            role = "admin";
            break;
        default: // user case 
            signature = config_service_1.env.userSignature;
            refreshSignature = config_service_1.env.userRefreshSignature;
            role = "user";
    }
    // access token and refreshToken
    const accessToken = jsonwebtoken_1.default.sign({ email: user.email, id: user._id }, signature, { audience: role, expiresIn: '30m' });
    const refreshToken = jsonwebtoken_1.default.sign({ email: user.email, id: user._id }, refreshSignature, { audience: role, expiresIn: '1y' });
    return { accessToken, refreshToken };
};
exports.generateToken = generateToken;
//  generate accessToken from refresh token 
const generateAccessTokenFromRefreshToken = async (refreshToken) => {
    let data = jsonwebtoken_1.default.decode(refreshToken);
    if (!data) {
        throw new error_exception_1.BadRequestException("invalid token");
    }
    let signature;
    let role;
    let refreshSignature;
    switch (data.aud) {
        case "admin":
            signature = config_service_1.env.adminSignature;
            refreshSignature = config_service_1.env.adminRefreshSignature;
            role = "admin";
            break;
        default:
            signature = config_service_1.env.userSignature;
            refreshSignature = config_service_1.env.userRefreshSignature;
            role = "user";
    }
    let decodeData = jsonwebtoken_1.default.verify(refreshToken, refreshSignature);
    let newAccessToken = jsonwebtoken_1.default.sign({ email: decodeData.email, id: decodeData.id }, signature, { expiresIn: "30min", audience: role });
    return { newAccessToken };
};
exports.generateAccessTokenFromRefreshToken = generateAccessTokenFromRefreshToken;
//# sourceMappingURL=token.service.js.map