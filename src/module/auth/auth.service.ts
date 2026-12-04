import { Model } from "mongoose"
import { IUser } from "../../common/interface/user.interface"
import { userModel } from "../../database/model/user.model"
import { DataBaseRepo } from "../../database/Repository/database.Repository"
import { generateAccessTokenFromRefreshToken, generateToken } from "../../common/services/token.service"



class AuthServices {
    private userRepo: DataBaseRepo<IUser>
    constructor() {
        this.userRepo = new DataBaseRepo<IUser>(userModel)
    }
    // login fun test
    async login(body: IUser) {
        await this.userRepo.create(body)
        let token = generateToken(body)
        return token
    }


    generateAccessToken(token: { refreshToken: string }) {
        let { refreshToken } = token
        let newAccessToken = generateAccessTokenFromRefreshToken(refreshToken)


        return newAccessToken
    }



}

// singleTone
const authServices = new AuthServices()
export default authServices