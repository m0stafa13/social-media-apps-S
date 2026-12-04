import { RoleEnums } from "../enums/user.enums";
export interface IUser {
    _id: string;
    name: string;
    email: string;
    password: string;
    isVerified?: boolean;
    phone: string;
    age?: number;
    role?: RoleEnums;
}
//# sourceMappingURL=user.interface.d.ts.map