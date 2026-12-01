import mongoose from "mongoose"
import { env } from "../config/config.service"

export const DataBaseConnection = () => {
    mongoose.connect(env.uri).then(() => {
        console.log("database connected successfully");
    }).catch((err) => {
        console.log(err, "from connection");
    })
}