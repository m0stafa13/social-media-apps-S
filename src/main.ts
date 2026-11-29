import express from "express"
import authRouter from "./module/auth/auth.controller"
const app = express()
app.use(express.json())

app.use("/auth", authRouter)


app.get("/", (req: express.Request, res: express.Response, next: express.NextFunction) => {
    res.json("server is running")
})

app.listen(3000, () => {
    console.log("server is running on port 3000");
})