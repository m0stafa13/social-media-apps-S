import Router from "express"
import express from "express"
import authServices from "./auth.service"
import { SuccessResponse } from "../../common/Exception/success.response"

const router = Router()
// *login api 
router.get("/login", async (req: express.Request, res: express.Response): Promise<void> => {
    let { message, accessToken, refreshToken } = await authServices.login(req.body)
    SuccessResponse({ res, data: { accessToken, refreshToken }, message })
})

export default router
//login
// signup
// getUserById
// vACount
// 