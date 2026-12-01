import { Model } from "mongoose";
export declare class DBRepository<TRaw> {
    private readonly model;
    constructor(model: Model<TRaw>);
    create(data: TRaw): Promise<import("mongoose").IfAny<TRaw, any, import("mongoose").Document<unknown, {}, TRaw, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TRaw> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TRaw, {}, import("mongoose").DefaultSchemaOptions>>>;
}
//# sourceMappingURL=database.Repository.d.ts.map