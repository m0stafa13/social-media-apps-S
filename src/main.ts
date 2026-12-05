import express from "express"
import authRouter from "./module/auth/auth.controller"
import { globalHandlingError } from "./common/utils/handlingError"
import cors from "cors"
import { rateLimit } from "express-rate-limit"
import { env } from "./config/config.service"
import { DataBaseConnection } from "./database/connection"
import { redisService } from "./common/services/redis.service"
const app = express()
// how many req in time 
const Limit = rateLimit({
    windowMs: 10 * 60 * 1000,// every 10 min
    limit: 200, // number of req in this time
    message: "to many req"
})
 
// cors to select the uri's to access you 
// your front end ip address 
app.use(cors({
    origin: "*"
}))
app.use(express.json())
// dataBase connection
DataBaseConnection()
// redisService.connect()
app.use("/auth", authRouter)

app.get("/", (req: express.Request, res: express.Response) => {
    res.json("server is running")
})
// global error 
app.use(globalHandlingError)
app.listen(env.port, () => {
    console.log(`server is running on port ${env.port} `);
})