import dotenv from "dotenv"
import path from "path"
dotenv.config({ path: path.resolve(`./.env.${process.env.NODE_ENV}`) })
let port = process.env.PORT as string
let uri = process.env.URI as string
let saltRound = process.env.SALT_ROUND as string
let mode = process.env.MODE as string
let userSignature = process.env.USER_SIGNATURE as string
let adminSignature = process.env.ADMIN_SIGNATURE as string
let adminRefreshSignature = process.env.ADMIN_REFRESH_SIGNATURE as string
let userRefreshSignature = process.env.USER_REFRESH_SIGNATURE as string
let mainEmail = process.env.APP_EMAIL as string
let pass = process.env.APP_PASSWORD as string
let redisUri = process.env.REDIS_URI as string
export const env = {
    port,
    uri,
    saltRound,
    mode,
    adminSignature,
    userSignature,
    adminRefreshSignature,
    userRefreshSignature,
    mainEmail, pass,
    redisUri
}