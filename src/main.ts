import express from "express"
import authRouter from "./module/auth/auth.controller"
import { globalHandlingError } from "./common/utils/handlingError"
import cors from "cors"
import { rateLimit } from "express-rate-limit"
import { env } from "./config/config.service"
import { DataBaseConnection } from "./database/connection"
import { redisService } from "./common/services/redis.service"
import { Server } from "socket.io"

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
redisService.connect()
app.use("/auth", authRouter)

app.get("/", (req: express.Request, res: express.Response) => {
    res.json("server is running")
})
// global error 
app.use(globalHandlingError)
const httpServer = app.listen(env.port, () => {
    console.log(`server is running on port ${env.port} `);
})
// create socket io server using http server
const io = new Server(httpServer, {
    cors: {
        origin: "*"
    }
})
// connection word for backend server only 
io.on("connection", (socket) => {
    // socket.emit==> with only one tap that send listen
    // io.emit ==> select all taps (connection with all pages on server)
    //socket.broadcast.emit  > send to all taps without me 
    console.log("socket server connected successfully");
    io.emit("sayHi", "from backend")
    socket.on("newProduct", (data) => {
        console.log(data);
        socket.emit("productAdded", "product added successfully")
    })
    socket.broadcast.emit("addNewProductAdmin", " admin add new product")


})
