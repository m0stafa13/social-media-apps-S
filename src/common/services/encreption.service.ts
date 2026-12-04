import { env } from "../../config/config.service";
import bcrypt from 'bcrypt';
// generate password 
export const generateHash = async ({ planText, salt = env.saltRound }: { planText: string, salt: string }) => {
    let hashedData = await bcrypt.hash(planText, salt)
    return hashedData
}
// compare and check password
export const compareHash = async ({ planText, hashedText }: { planText: string, hashedText: string }) => {
    let result = await bcrypt.compare(planText, hashedText)
    return result
}