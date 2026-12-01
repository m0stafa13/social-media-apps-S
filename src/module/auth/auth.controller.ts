import Router from "express"
import type { Request, Response } from "express"
import authServices from "./auth.service"
import { SuccessResponse } from "../../common/Exception/success.response"
import { signUpSchema } from "./auth.validation"
import { validation } from "../../common/services/validation.service"
const router = Router()

router.post("/", validation(signUpSchema), async (req: Request, res: Response): Promise<void> => {
    let data = await authServices.login(req.body)
    SuccessResponse({ res, data })
})

export default router  