import { ApplicationException, BadRequestException, ConflictException, NotFoundException, TooManyRequestsException, UnauthorizedException } from "../../common/Exception/error.exception"

class AuthServices {


    login(data: any) {
        return data
    }


}

// singleTone
const authServices = new AuthServices()
export default authServices