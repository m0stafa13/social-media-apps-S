import mongoose from "mongoose";
import { IUser } from "../../common/interface/user.interface";
export declare const userModel: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & Required<{
    _id: string | undefined;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser & Required<{
    _id: string | undefined;
}> & {
    __v: number;
}>;
//# sourceMappingURL=user.model.d.ts.map