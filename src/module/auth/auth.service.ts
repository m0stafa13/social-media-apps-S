import { LoginDto } from "./dto/auth.dto"


class AuthServices {
    // login as test
    async login(data: LoginDto): Promise<any> {
        return data
    }
}

// singleTone
const authServices = new AuthServices()
export default authServices