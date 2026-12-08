import { BadRequestException, ConflictException, NotFoundException } from "../../common/Exception/error.exception"
import { IUser } from "../../common/interface/user.interface"
import { sendEmail } from "../../common/services/email.service"
import { compareHash, generateHash } from "../../common/services/encreption.service"
import { redisService } from "../../common/services/redis.service"
import { userModel } from "../../database/model/user.model"
import { DataBaseRepo } from "../../database/Repository/database.Repository"
import { generateToken } from './../../common/services/token.service';
import jwt from 'jsonwebtoken';
import { JwtPayload } from 'jsonwebtoken';

class AuthServices {
    // user vars is var contain all dbRepo method and will work with user model 
    private user: DataBaseRepo<IUser>
    constructor() {
        this.user = new DataBaseRepo<IUser>(userModel)
    }
    //!login method 
    async login(body: IUser): Promise<{ message: string, accessToken: string, refreshToken: string }> {
        let { email, password } = body
        let existedUser = await this.user.findOne({ filter: { email } })
        // *if user is not found 
        if (!existedUser) {
            throw new NotFoundException("user not found")
        }
        if (!existedUser.isVerified) {
            throw new BadRequestException("Account is not verified")
        }
        //*checking password 
        let result = await compareHash({ planText: password, hashedText: existedUser.password })
        if (!result) {
            throw new BadRequestException("password is not correct")
        }
        //*create tokens 
        let { accessToken, refreshToken } = generateToken(existedUser)
        return { accessToken, refreshToken, message: "User login successfully" }
    }
    //!signup method
    async signUp(body: IUser): Promise<any> {
        let { email, password, confirmPassword, name, phone, age } = body
        // *check password is found or not
        let checkExist = await this.user.findOne({ filter: { email } })
        if (checkExist) {
            throw new ConflictException("user already exists with this email")
        }
        // *hashing password
        let hashedPassword = await generateHash({ planText: password }) as string
        if (!hashedPassword) {
            throw new BadRequestException("Password something went wrong")
        }
        //* adding user 
        let addedUser = await this.user.create({ email, password: hashedPassword, age, name, phone })
        //*Verify Account
        let { accessToken } = generateToken(addedUser)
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
        `

        //!//! old otp  
        // let otp = Math.round(Math.random() * 1000000)
        // redisService.set(`${addedUser._id}OTP`, String(otp), 120)
        // // send email with otp 
        await sendEmail({ to: addedUser.email, subject: "sign up", html })
        return addedUser
    }
    //!get user by id
    async getUserById(id: string): Promise<any> {
        let user = await this.user.findById({ id })
        if (!user) {
            throw new NotFoundException("user not found")
        }
        return user
    }

    async verify(params: any) {

        let { token } = params
        let decoded = jwt.decode(token) as JwtPayload
        let user = await this.user.findById({ id: decoded.id })
        if (user?.isVerified) {
            return "Account already verified"
        }
        let updatedUser = await this.user.findByIdAndUpdate({ id: decoded.id, data: { isVerified: true } })
        if (updatedUser) return updatedUser
        throw new BadRequestException("some thing went wrong")
    }
}
// singleTone
const authServices = new AuthServices()
export default authServices
