import nodemailer from "nodemailer";
import { env } from "../../config/config.service";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        pass: env.pass,
        user: env.mainEmail
    }
})
export const sendEmail = ({ to, subject, html }: { to: string, subject: string, html: string }) => {
    transporter.sendMail({
        from: "media@gmail.com",
        to,
        subject,
        html
    })
    console.log("email send successfully")
}