import { env } from "../../config/config.service";
import bcrypt from 'bcrypt';
// generate password

export const generateHash = async ({ planText, salt = env.saltRound }: { planText: string, salt?: string }) => {
    let hashedData = await bcrypt.hash(planText, Number(salt))
    return hashedData
}
// compare and check password
export const compareHash = async ({ planText, hashedText }: { planText: string, hashedText: string }) => {
    let result = await bcrypt.compare(planText, hashedText)
    return result
}



// !Rev
// import { env } from "../../config/config.service";
// import bcrypt from "bcrypt"
//// generate new hash Text
// export const generateHash = async ({ planText, salt = env.saltRound }: { planText: string, salt: string }) => {
//     let hashedData = await bcrypt.hash(planText, salt)
//     return hashedData
// }

// // compare data
// export const compareHash = async ({ planText, hashText }: { planText: string, hashText: string }) => {
//     return await bcrypt.compare(planText, hashText)
// }