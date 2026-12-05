export declare const generateHash: ({ planText, salt }: {
    planText: string;
    salt?: string;
}) => Promise<string>;
export declare const compareHash: ({ planText, hashedText }: {
    planText: string;
    hashedText: string;
}) => Promise<boolean>;
//# sourceMappingURL=encreption.service.d.ts.map