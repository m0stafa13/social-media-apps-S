"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const error_exception_1 = require("../../common/Exception/error.exception");
const email_service_1 = require("../../common/services/email.service");
const encreption_service_1 = require("../../common/services/encreption.service");
const redis_service_1 = require("../../common/services/redis.service");
const user_model_1 = require("../../database/model/user.model");
const database_Repository_1 = require("../../database/Repository/database.Repository");
const token_service_1 = require("./../../common/services/token.service");
class AuthServices {
    // user vars is var contain all dbRepo method and will work with user model 
    user;
    constructor() {
        this.user = new database_Repository_1.DataBaseRepo(user_model_1.userModel);
    }
    //!login method 
    async login(body) {
        let { email, password } = body;
        let existedUser = await this.user.findOne({ filter: { email } });
        // *if user is not found 
        if (!existedUser) {
            throw new error_exception_1.NotFoundException("user not found");
        }
        if (!existedUser.isVerified) {
            throw new error_exception_1.BadRequestException("Account is not verified");
        }
        //*checking password 
        let result = await (0, encreption_service_1.compareHash)({ planText: password, hashedText: existedUser.password });
        if (!result) {
            throw new error_exception_1.BadRequestException("password is not correct");
        }
        //*create tokens 
        let { accessToken, refreshToken } = (0, token_service_1.generateToken)(existedUser);
        return { accessToken, refreshToken, message: "User login successfully" };
    }
    //!signup method
    async signUp(body) {
        let { email, password, confirmPassword, name, phone, age } = body;
        // *check password is found or not
        let checkExist = await this.user.findOne({ filter: { email } });
        if (checkExist) {
            throw new error_exception_1.ConflictException("user already exists with this email");
        }
        // *hashing password
        let hashedPassword = await (0, encreption_service_1.generateHash)({ planText: password });
        if (!hashedPassword) {
            throw new error_exception_1.BadRequestException("Password something went wrong");
        }
        //* adding user 
        let addedUser = await this.user.create({ email, password: hashedPassword, age, name, phone });
        // otp  
        let otp = Math.round(Math.random() * 1000000);
        redis_service_1.redisService.set(`${addedUser._id}OTP`, String(otp), 120);
        // send email with otp 
        await (0, email_service_1.sendEmail)({ to: addedUser.email, subject: "sign up", html: `<h1>${otp}</h1>` });
        return addedUser;
    }
    //!get user by id
    async getUserById(id) {
        let user = await this.user.findById({ id });
        if (!user) {
            throw new error_exception_1.NotFoundException("user not found");
        }
        return user;
    }
}
// singleTone
const authServices = new AuthServices();
exports.default = authServices;
//# sourceMappingURL=auth.service.js.map