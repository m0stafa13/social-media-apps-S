import { Model, PopulateOptions, QueryFilter, QueryOptions, Types, UpdateQuery } from "mongoose";
export declare class DataBaseRepo<Type> {
    private model;
    constructor(model: Model<Type>);
    create(data: Type): Promise<import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>>;
    findOne({ filter, populate, select }: {
        filter: QueryFilter<Type>;
        select?: string | null;
        populate?: PopulateOptions | PopulateOptions[] | undefined;
    }): import("mongoose").Query<import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>> | null, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "findOne", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    find({ filter, populate, select }: {
        filter?: QueryFilter<Type>;
        populate?: PopulateOptions | PopulateOptions[] | undefined;
        select?: string | null;
    }): import("mongoose").Query<import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>[], import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "find", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    findById({ id, select, populate }: {
        id: Types.ObjectId | string;
        select?: string;
        populate?: PopulateOptions | PopulateOptions[] | undefined;
    }): import("mongoose").Query<import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>> | null, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "findOne", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    delete({ filter }: {
        filter: QueryFilter<Type>;
    }): import("mongoose").Query<import("mongodb").DeleteResult, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "deleteOne", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    deleteMany({ filter }: {
        filter: QueryFilter<Type>;
    }): import("mongoose").Query<import("mongodb").DeleteResult, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "deleteMany", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    findAndDelete({ filter }: {
        filter: QueryFilter<Type>;
    }): import("mongoose").Query<import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>> | null, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "findOneAndDelete", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    findByIdAndDelete({ id }: {
        id: Types.ObjectId | string;
    }): import("mongoose").Query<import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>> | null, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "findOneAndDelete", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    updateOne({ filter, data }: {
        filter: QueryFilter<Type>;
        data: UpdateQuery<Type>;
    }): import("mongoose").Query<import("mongoose").UpdateWriteOpResult, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "updateOne", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    updateMany({ filter, data }: {
        filter: QueryFilter<Type>;
        data: UpdateQuery<Type>;
    }): import("mongoose").Query<import("mongoose").UpdateWriteOpResult, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "updateMany", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    findAndUpdate({ filter, data, option }: {
        filter: QueryFilter<Type>;
        data: UpdateQuery<Type>;
        option?: QueryOptions<Type>;
    }): import("mongoose").Query<import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>> | null, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "findOneAndUpdate", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
    findByIdAndUpdate({ id, data, option }: {
        id: Types.ObjectId | string;
        data: UpdateQuery<Type>;
        option?: QueryOptions<Type>;
    }): import("mongoose").Query<import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>> | null, import("mongoose").IfAny<Type, any, import("mongoose").Document<unknown, {}, Type, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<Type> & {
        __v: number;
    } & import("mongoose").AddDefaultId<Type, {}, import("mongoose").DefaultSchemaOptions>>, {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never, "findOneAndUpdate", {}, import("mongoose").Require_id<Type> extends infer T ? T extends import("mongoose").Require_id<Type> ? T extends {
        __v?: infer U;
    } ? T : T & {
        __v: number;
    } : never : never>;
}
//# sourceMappingURL=database.Repository.d.ts.map