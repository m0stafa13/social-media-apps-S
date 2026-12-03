import { IUser } from "../../common/interface/user.interface";
declare class AuthServices {
    private userRepo;
    constructor();
    login(body: IUser): Promise<import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
}
declare const authServices: AuthServices;
export default authServices;
//# sourceMappingURL=auth.service.d.ts.map