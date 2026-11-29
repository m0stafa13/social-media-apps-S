import Router from "express"
import type { Request, Response } from "express"
import authServices from "./auth.service"
import { SuccessResponse } from "../../common/Exception/success.response"
const router = Router()

router.post("/", async (req: Request, res: Response): Promise<void> => {
    let data = await authServices.login(req.body)
    SuccessResponse({ res, data })
})

export default router  