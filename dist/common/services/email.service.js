"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_service_1 = require("../../config/config.service");
const transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        pass: config_service_1.env.pass,
        user: config_service_1.env.mainEmail
    }
});
const sendEmail = async ({ to, subject, html }) => {
    try {
        const info = await transporter.sendMail({
            from: "Social Media",
            to,
            subject,
            html
        });
        console.log("Email sent successfully:");
        return true;
    }
    catch (error) {
        console.error("Error sending email:", error);
        return false;
    }
};
exports.sendEmail = sendEmail;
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
//# sourceMappingURL=email.service.js.map