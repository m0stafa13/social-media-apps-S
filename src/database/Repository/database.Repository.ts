
// import { Model } from "mongoose"

import { Model, PopulateOption, PopulateOptions, QueryFilter, QueryOptions, Types, UpdateQuery } from "mongoose";


export class DataBaseRepo<Type> {
    private model: Model<Type>
    constructor(model: Model<Type>) {
        this.model = model
    }

    // crate 
    create(data: Type) {
        return this.model.create(data)
    }
    //!finds
    // find one with some options
    findOne({ filter, populate, select }: { filter: QueryFilter<Type>, select?: string | null, populate?: PopulateOptions | PopulateOptions[] | undefined }) {
        let query = this.model.findOne(filter)
        if (select) {
            query = query.select(select)
        }
        if (populate) {
            query = query.populate(populate)
        }
        return query
    }
    // find with some options 
    find({ filter, populate, select }: { filter?: QueryFilter<Type>, populate?: PopulateOptions | PopulateOptions[] | undefined, select?: string | null }) {
        let query = this.model.find()
        if (filter) {
            query = query.find(filter)
        }
        if (select) {
            query = query.select(select)
        }
        if (populate) {
            query = query.populate(populate)
        }
        return query
    }
    // findById 
    findById({ id, select, populate }: { id: Types.ObjectId | string, select?: string, populate?: PopulateOptions | PopulateOptions[] | undefined }) {
        let query = this.model.findById(id)
        if (select) {
            query = query.select(select)
        }
        if (populate) {
            query = query.populate(populate)
        }
        return query
    }
    //! deleteOne
    delete({ filter }: { filter: QueryFilter<Type> }) {
        return this.model.deleteOne(filter)
    }
    //deleteMany
    deleteMany({ filter }: { filter: QueryFilter<Type> }) {
        return this.model.deleteMany(filter)
    }
    // findOneAndDelete
    findAndDelete({ filter }: { filter: QueryFilter<Type> }) {
        return this.model.findOneAndDelete(filter)
    }
    //findByIdAndDelete
    findByIdAndDelete({ id }: { id: Types.ObjectId | string }) {
        return this.model.findByIdAndDelete(id)
    }
    //!update
    // updateOne 
    updateOne({ filter, data }: { filter: QueryFilter<Type>, data: UpdateQuery<Type> }) {
        return this.model.updateOne(filter, data)
    }
    // updateMany 
    updateMany({ filter, data }: { filter: QueryFilter<Type>, data: UpdateQuery<Type> }) {
        return this.model.updateMany(filter, data)
    }
    //findOneAndUpdate
    findAndUpdate({ filter, data, option = { new: true } }: { filter: QueryFilter<Type>, data: UpdateQuery<Type>, option?: QueryOptions<Type> }) {
        return this.model.findOneAndUpdate(filter, data, option)
    }
    // findByIdAndUpdate

    findByIdAndUpdate({ id, data, option = { new: true } }: { id: Types.ObjectId | string, data: UpdateQuery<Type>, option?: QueryOptions<Type> }) {
        return this.model.findByIdAndUpdate(id, data, option)
    }

}
