import { RoleEnums } from "../enums/user.enums";
export interface IUser {
    _id?: string | undefined;
    name: string;
    email: string;
    password: string;
    isVerified?: boolean | undefined;
    phone: string;
    age?: number | undefined;
    role?: RoleEnums | undefined;
    confirmPassword?: string | undefined;
}
//# sourceMappingURL=user.interface.d.ts.map