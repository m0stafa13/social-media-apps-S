import { BadRequestException, ConflictException, NotFoundException } from "../../common/Exception/error.exception"
import { IUser } from "../../common/interface/user.interface"
import { sendEmail } from "../../common/services/email.service"
import { compareHash, generateHash } from "../../common/services/encreption.service"
import { redisService } from "../../common/services/redis.service"
import { userModel } from "../../database/model/user.model"
import { DataBaseRepo } from "../../database/Repository/database.Repository"
import { generateToken } from './../../common/services/token.service';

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
        // otp  
        let otp = Math.round(Math.random() * 1000000)
        redisService.set(`${addedUser._id}OTP`, String(otp), 120)
        // send email with otp 
        await sendEmail({ to: addedUser.email, subject: "sign up", html: `<h1>${otp}</h1>` })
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
}
// singleTone
const authServices = new AuthServices()
export default authServices
