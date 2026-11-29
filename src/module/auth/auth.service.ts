import { ApplicationException } from "../../common/Exception/error.exception"

class AuthServices {


    login(data: any) {
        // throw new ApplicationException("mostafa mahmoud", 300, {})
        return data
    }


}

// singleTone
const authServices = new AuthServices()
export default authServices