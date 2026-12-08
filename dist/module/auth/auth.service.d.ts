import { IUser } from "../../common/interface/user.interface";
declare class AuthServices {
    private user;
    constructor();
    login(body: IUser): Promise<{
        message: string;
        accessToken: string;
        refreshToken: string;
    }>;
    signUp(body: IUser): Promise<any>;
    getUserById(id: string): Promise<any>;
    verify(params: any): Promise<"Account already verified" | (import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
        _id: string | undefined;
    }> & {
        __v: number;
    } & {
        id: string;
    })>;
}
declare const authServices: AuthServices;
export default authServices;
//# sourceMappingURL=auth.service.d.ts.map