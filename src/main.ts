import express from "express"
import authRouter from "./module/auth/auth.controller"
import { globalHandlingError } from "./common/utils/handlingError"
import cors from "cors"

const app = express()
app.use(cors({
    origin: "*"
}))
app.use(express.json())

app.use("/auth", authRouter)

// check server is run 
app.get("/", (req: express.Request, res: express.Response, next: express.NextFunction) => {
    res.json("server is running")
})
// global error 
app.use(globalHandlingError)
app.listen(3000, () => {
    console.log("server is running on port 3000");
})