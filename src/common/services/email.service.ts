import nodemailer from "nodemailer";
import { env } from "../../config/config.service";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        pass: env.pass,
        user: env.mainEmail
    }
})
interface EmailOptions {
    to: string;
    subject: string;
    html: string;
}
export const sendEmail = async ({ to, subject, html }: EmailOptions) => {
    try {
        const info = await transporter.sendMail({
            from: "Social Media",
            to,
            subject,
            html
        })
        console.log("Email sent successfully:");
        return true;
    } catch (error) {
        console.error("Error sending email:", error);
        return false;
    }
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