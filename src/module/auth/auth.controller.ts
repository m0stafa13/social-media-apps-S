import Router from "express"
import type { Request, Response } from "express"
import authServices from "./auth.service"
const router = Router()

router.post("/", async (req: Request, res: Response): Promise<void> => {
    let data = await authServices.login(req.body)
    res.json({
        data, message: "done"
    })
})

export default router  