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


//Rev
// import nodemailer from "nodemailer";
// import { env } from "../../config/config.service";

// const transformer = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//         pass: env.pass,
//         user: env.mainEmail
//     }
// })
// export const sendEmail = ({ to, subject, html }: { to: string, subject: string, html: string }) => {
//     transformer.sendMail({
//         from: "media app",
//         to, subject, html
//     })
//     console.log("Email sent successfully");
// }