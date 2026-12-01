"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../../database/model/user.model");
const database_Repository_1 = require("../../database/Repository/database.Repository");
class AuthServices {
    authRepo;
    constructor() {
        this.authRepo = new database_Repository_1.DBRepository(user_model_1.userModel);
    }
    // login as test
    async login(body) {
        // let data = await this.authRepo.create(body)
        let data = user_model_1.userModel.create(body);
        return data;
    }
}
// singleTone
const authServices = new AuthServices();
exports.default = authServices;
//# sourceMappingURL=auth.service.js.map