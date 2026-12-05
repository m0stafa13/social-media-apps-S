"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config({ path: path_1.default.resolve(`./.env.${process.env.NODE_ENV}`) });
let port = process.env.PORT;
let uri = process.env.URI;
let saltRound = process.env.SALT_ROUND;
let mode = process.env.MODE;
let userSignature = process.env.USER_SIGNATURE;
let adminSignature = process.env.ADMIN_SIGNATURE;
let adminRefreshSignature = process.env.ADMIN_REFRESH_SIGNATURE;
let userRefreshSignature = process.env.USER_REFRESH_SIGNATURE;
let mainEmail = process.env.APP_EMAIL;
let pass = process.env.APP_PASSWORD;
let redisUri = process.env.REDIS_URI;
exports.env = {
    port,
    uri,
    saltRound,
    mode,
    adminSignature,
    userSignature,
    adminRefreshSignature,
    userRefreshSignature,
    mainEmail, pass,
    redisUri
};
//# sourceMappingURL=config.service.js.map