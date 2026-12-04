"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../../database/model/user.model");
const database_Repository_1 = require("../../database/Repository/database.Repository");
const token_service_1 = require("../../common/services/token.service");
class AuthServices {
    userRepo;
    constructor() {
        this.userRepo = new database_Repository_1.DataBaseRepo(user_model_1.userModel);
    }
    // login fun test
    async login(body) {
        await this.userRepo.create(body);
        let token = (0, token_service_1.generateToken)(body);
        return token;
    }
    generateAccessToken(token) {
        let { refreshToken } = token;
        let newAccessToken = (0, token_service_1.generateAccessTokenFromRefreshToken)(refreshToken);
        return newAccessToken;
    }
}
// singleTone
const authServices = new AuthServices();
exports.default = authServices;
//# sourceMappingURL=auth.service.js.map