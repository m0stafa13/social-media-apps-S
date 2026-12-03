import { Model } from "mongoose"
import { IUser } from "../../common/interface/user.interface"
import { userModel } from "../../database/model/user.model"
import { DataBaseRepo } from "../../database/Repository/database.Repository"



class AuthServices {
    private userRepo: DataBaseRepo<IUser>
    constructor() {
        this.userRepo = new DataBaseRepo<IUser>(userModel)
    }
    // login fun test
    async login(body: IUser) {
        let data = await this.userRepo.create(body)
        return data
    }






}

// singleTone
const authServices = new AuthServices()
export default authServices