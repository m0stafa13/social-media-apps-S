import jwt, { JwtPayload } from "jsonwebtoken"
import express from 'express';
import { BadRequestException, NotFoundException } from '../Exception/error.exception';
import { env } from "../../config/config.service";
import { IRequest } from "../interface/request.interface";


export const auth = (req: IRequest, res: express.Response, next: express.NextFunction): void => {
    if (!req.headers.authorization) {
        throw new NotFoundException("Token is not found")
    }
    let [flag, token] = req.headers.authorization.split(" ")
    if (!token) {
        throw new NotFoundException("Token is not found")
    }
    switch (flag) {
        case "Bearer":
            let { aud } = jwt.decode(token) as JwtPayload
            let signature: string
            switch (aud) {
                case "admin":
                    signature = env.adminSignature
                    break
                default:
                    // user case
                    signature = env.userSignature
                    break
            }
            //verify using signature if admin or user 
            let decodedData = jwt.verify(token, signature) as JwtPayload
            if (decodedData) {
                req.userId = decodedData.id
                next()
            }
            else {
                throw new BadRequestException("Invalid token")
            }
            break
    }
}