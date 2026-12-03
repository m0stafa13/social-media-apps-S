"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../../database/model/user.model");
const database_Repository_1 = require("../../database/Repository/database.Repository");
class AuthServices {
    userRepo;
    constructor() {
        this.userRepo = new database_Repository_1.DataBaseRepo(user_model_1.userModel);
    }
    // login fun test
    async login(body) {
        let data = await this.userRepo.create(body);
        return data;
    }
}
// singleTone
const authServices = new AuthServices();
exports.default = authServices;
//# sourceMappingURL=auth.service.js.map