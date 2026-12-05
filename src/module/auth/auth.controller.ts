import Router from "express"
import express from "express"
import authServices from "./auth.service"
import { SuccessResponse } from "../../common/Exception/success.response"
import { validation } from "../../common/services/validation.service"
import { loginSchema, signUpSchema } from "./auth.validation"

const router = Router()
// *login api 
router.get("/login", validation(loginSchema), async (req: express.Request, res: express.Response): Promise<void> => {
    let { message, accessToken, refreshToken } = await authServices.login(req.body)
    SuccessResponse({ res, data: { accessToken, refreshToken }, message })
})
// *signup 
router.post("/signup", validation(signUpSchema), async (req: express.Request, res: express.Response): Promise<void> => {
    let data = await authServices.signUp(req.body)
    SuccessResponse({ res, status: 201, message: "Account crated successfully", data })
})

export default router
//login
// signup
// getUserById
// vACount
// 