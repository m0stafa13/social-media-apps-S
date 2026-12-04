import { IUser } from "../../common/interface/user.interface";
declare class AuthServices {
    private userRepo;
    constructor();
    login(body: IUser): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    generateAccessToken(token: {
        refreshToken: string;
    }): Promise<{
        newAccessToken: string;
    }>;
}
declare const authServices: AuthServices;
export default authServices;
//# sourceMappingURL=auth.service.d.ts.map