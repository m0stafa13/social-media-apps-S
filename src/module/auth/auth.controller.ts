import Router from "express"
import type { Request, Response } from "express"
const router = Router()


router.post("/", (req: Request, res: Response) => {
    let data = req.body

    console.log(data);

    res.json(data)
})

export default router 