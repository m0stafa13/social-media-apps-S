import { IUser } from "../../common/interface/user.interface"
import { userModel } from "../../database/model/user.model"
import { DBRepository } from "../../database/Repository/database.Repository"
import { LoginDto } from "./dto/auth.dto"


class AuthServices {
    private authRepo: DBRepository<IUser>

    constructor() {
        this.authRepo = new DBRepository<IUser>(userModel)
    }


    // login as test
    async login(body: IUser): Promise<any> {
        // let data = await this.authRepo.create(body)
        let data = userModel.create(body)
        return data
    }
}

// singleTone
const authServices = new AuthServices()
export default authServices