import { BadRequestException, NotFoundException } from "../../common/Exception/error.exception"
import { IUser } from "../../common/interface/user.interface"
import { compareHash } from "../../common/services/encreption.service"
import { userModel } from "../../database/model/user.model"
import { DataBaseRepo } from "../../database/Repository/database.Repository"
import { generateToken } from './../../common/services/token.service';

class AuthServices {
    // user vars is var contain all dbRepo method and will work with user model 
    private user: DataBaseRepo<IUser>
    constructor() {
        this.user = new DataBaseRepo<IUser>(userModel)
    }
    async login(body: IUser): Promise<{ message: string, accessToken: string, refreshToken: string }> {
        let { email, password } = body
        let existedUser = await this.user.findOne({ filter: { email } })
        // log
        console.log(existedUser, "from cheick user exist or not ");
        // *if user is not found 
        if (!existedUser) {
            throw new NotFoundException("user not found")
        }
        //*checking password 
        let result = compareHash({ planText: password, hashedText: existedUser.password })
        console.log(result, "from result");
        if (!result) {
            throw new BadRequestException("password is not correct")
        }
        //*create tokens 
        let { accessToken, refreshToken } = generateToken(existedUser)
        return { accessToken, refreshToken, message: "User login successfully" }
    }
}

// singleTone
const authServices = new AuthServices()
export default authServices
