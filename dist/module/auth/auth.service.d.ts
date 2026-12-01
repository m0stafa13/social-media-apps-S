import { IUser } from "../../common/interface/user.interface";
declare class AuthServices {
    private authRepo;
    constructor();
    login(body: IUser): Promise<any>;
}
declare const authServices: AuthServices;
export default authServices;
//# sourceMappingURL=auth.service.d.ts.map