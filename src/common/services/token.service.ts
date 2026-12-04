import jwt, { JwtPayload } from "jsonwebtoken"
import { IUser } from "../interface/user.interface"
import { env } from "../../config/config.service"
import { BadRequestException } from "../Exception/error.exception"
export const generateToken = (user: IUser) => {
    let signature: string
    let refreshSignature: string
    let role: string
    switch (user.role) {
        case 1: // admin case 
            signature = env.adminSignature
            refreshSignature = env.adminRefreshSignature
            role = "admin"
            break
        default: // user case 
            signature = env.userSignature
            refreshSignature = env.userRefreshSignature
            role = "user"
    }
    // access token and refreshToken
    const accessToken: string = jwt.sign({ email: user.email, id: user._id }, signature, { audience: role, expiresIn: '30m' })
    const refreshToken: string = jwt.sign({ email: user.email, id: user._id }, refreshSignature, { audience: role, expiresIn: '1y' })
    return { accessToken, refreshToken }
}

//  generate accessToken from refresh token 
export const generateAccessTokenFromRefreshToken = async (refreshToken: string) => {
    let data = jwt.decode(refreshToken) as JwtPayload
    if (!data) {
        throw new BadRequestException("invalid token")
    }
    let signature: string
    let role: string
    let refreshSignature: string

    switch (data.aud) {
        case "admin":
            signature = env.adminSignature
            refreshSignature = env.adminRefreshSignature
            role = "admin"
            break
        default:
            signature = env.userSignature
            refreshSignature = env.userRefreshSignature
            role = "user"
    }
    let decodeData = jwt.verify(refreshToken, refreshSignature) as JwtPayload
    let newAccessToken = jwt.sign({ email: decodeData.email, id: decodeData.id }, signature, { expiresIn: "30min", audience: role })
    return { newAccessToken }


}