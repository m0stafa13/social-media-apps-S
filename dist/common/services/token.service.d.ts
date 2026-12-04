import { IUser } from "../interface/user.interface";
export declare const generateToken: (user: IUser) => {
    accessToken: string;
    refreshToken: string;
};
export declare const generateAccessTokenFromRefreshToken: (refreshToken: string) => Promise<{
    newAccessToken: string;
}>;
//# sourceMappingURL=token.service.d.ts.map