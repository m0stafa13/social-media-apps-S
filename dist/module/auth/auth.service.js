"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const error_exception_1 = require("../../common/Exception/error.exception");
const encreption_service_1 = require("../../common/services/encreption.service");
const user_model_1 = require("../../database/model/user.model");
const database_Repository_1 = require("../../database/Repository/database.Repository");
const token_service_1 = require("./../../common/services/token.service");
class AuthServices {
    // user vars is var contain all dbRepo method and will work with user model 
    user;
    constructor() {
        this.user = new database_Repository_1.DataBaseRepo(user_model_1.userModel);
    }
    async login(body) {
        let { email, password } = body;
        let existedUser = await this.user.findOne({ filter: { email } });
        // log
        console.log(existedUser, "from cheick user exist or not ");
        // *if user is not found 
        if (!existedUser) {
            throw new error_exception_1.NotFoundException("user not found");
        }
        //*checking password 
        let result = (0, encreption_service_1.compareHash)({ planText: password, hashedText: existedUser.password });
        console.log(result, "from result");
        if (!result) {
            throw new error_exception_1.BadRequestException("password is not correct");
        }
        //*create tokens 
        let { accessToken, refreshToken } = (0, token_service_1.generateToken)(existedUser);
        return { accessToken, refreshToken, message: "User login successfully" };
    }
}
// singleTone
const authServices = new AuthServices();
exports.default = authServices;
//# sourceMappingURL=auth.service.js.map