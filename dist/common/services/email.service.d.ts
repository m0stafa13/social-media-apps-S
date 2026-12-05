interface EmailOptions {
    to: string;
    subject: string;
    html: string;
}
export declare const sendEmail: ({ to, subject, html }: EmailOptions) => Promise<boolean>;
export {};
//# sourceMappingURL=email.service.d.ts.map