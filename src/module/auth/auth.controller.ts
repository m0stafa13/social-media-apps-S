import Router from "express"
import express from "express"
import authServices from "./auth.service"
import { SuccessResponse } from "../../common/Exception/success.response"
import { validation } from "../../common/services/validation.service"
import { loginSchema, signUpSchema } from "./auth.validation"
import { auth } from './../../common/middleware/auth.middleware';
import { IRequest } from "../../common/interface/request.interface"
import { upload } from "../../common/utils/multer"

const router = Router()
// *login api 
router.get("/login", validation(loginSchema), async (req: express.Request, res: express.Response): Promise<void> => {
    let { message, accessToken, refreshToken } = await authServices.login(req.body)
    SuccessResponse({ res, data: { accessToken, refreshToken }, message })
})
// *signup 
router.post("/signup", upload({ dist: "س" }).single("image"), validation(signUpSchema), async (req: express.Request, res: express.Response): Promise<void> => {
    return console.log(req.file);

    let data = await authServices.signUp(req.body)
    SuccessResponse({ res, status: 201, message: "Account crated successfully", data })
})
// * get user by id
router.get("/get-user-by-id", auth, async (req: IRequest, res: express.Response): Promise<void> => {
    let data = await authServices.getUserById(req.userId as string)
    SuccessResponse({ res, message: "user found successfully", data })
})
//* verify account 
router.get("/verify-account", async (req: express.Request, res: express.Response) => {
    let data = await authServices.verify(req.query)
    SuccessResponse({ res, data })
})

export default router
//login
// signup
// getUserById
// vACount
// 