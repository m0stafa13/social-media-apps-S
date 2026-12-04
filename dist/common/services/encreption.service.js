"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareHash = exports.generateHash = void 0;
const config_service_1 = require("../../config/config.service");
const bcrypt_1 = __importDefault(require("bcrypt"));
// generate password 
const generateHash = async ({ planText, salt = config_service_1.env.saltRound }) => {
    let hashedData = await bcrypt_1.default.hash(planText, salt);
    return hashedData;
};
exports.generateHash = generateHash;
// compare and check password
const compareHash = async ({ planText, hashedText }) => {
    let result = await bcrypt_1.default.compare(planText, hashedText);
    return result;
};
exports.compareHash = compareHash;
//# sourceMappingURL=encreption.service.js.map