"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const error_exception_1 = require("../../common/Exception/error.exception");
const email_service_1 = require("../../common/services/email.service");
const encreption_service_1 = require("../../common/services/encreption.service");
const user_model_1 = require("../../database/model/user.model");
const database_Repository_1 = require("../../database/Repository/database.Repository");
const token_service_1 = require("./../../common/services/token.service");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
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
        //*Verify Account
        let { accessToken } = (0, token_service_1.generateToken)(addedUser);
        let html = `
    
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f7f6;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <!-- Main Card -->
        <table role="presentation" style="width: 100%; max-width: 500px; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); overflow: hidden; border: 1px solid #eaeaea;">
          
          <!-- Header Banner -->
          <tr>
            <td style="background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%); padding: 30px 20px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: 0.5px;">
                Social Media App
              </h1>
            </td>
          </tr>

          <!-- Content Body -->
          <tr>
            <td style="padding: 40px 30px; text-align: center;">
              <h2 style="margin: 0 0 15px; color: #1f2937; font-size: 22px; font-weight: 600;">
                Welcome to our community! 
              </h2>
              <p style="margin: 0 0 25px; color: #4b5563; font-size: 15px; line-height: 1.6;">
                Thanks for signing up! We're excited to have you on board. Please click the button below to verify your email address and activate your account.
              </p>

              <!-- Verify Button -->
              <a href="http://localhost:3000/auth/verify-account?token=${accessToken}" 
                 style="display: inline-block; padding: 14px 32px; background-color: #4f46e5; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600; border-radius: 8px; box-shadow: 0 4px 6px rgba(79, 70, 229, 0.25);">
                Verify Your Account
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
        `;
        //!//! old otp  
        // let otp = Math.round(Math.random() * 1000000)
        // redisService.set(`${addedUser._id}OTP`, String(otp), 120)
        // // send email with otp 
        await (0, email_service_1.sendEmail)({ to: addedUser.email, subject: "sign up", html });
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
    async verify(params) {
        let { token } = params;
        let decoded = jsonwebtoken_1.default.decode(token);
        let user = await this.user.findById({ id: decoded.id });
        if (user?.isVerified) {
            return "Account already verified";
        }
        let updatedUser = await this.user.findByIdAndUpdate({ id: decoded.id, data: { isVerified: true } });
        if (updatedUser)
            return updatedUser;
        throw new error_exception_1.BadRequestException("some thing went wrong");
    }
}
// singleTone
const authServices = new AuthServices();
exports.default = authServices;
//# sourceMappingURL=auth.service.js.map