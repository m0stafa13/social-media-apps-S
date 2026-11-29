import { LoginDto } from "./dto/auth.dto";
declare class AuthServices {
    login(data: LoginDto): Promise<any>;
}
declare const authServices: AuthServices;
export default authServices;
//# sourceMappingURL=auth.service.d.ts.map