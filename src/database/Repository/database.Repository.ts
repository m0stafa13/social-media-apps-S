
// import { Model } from "mongoose"

import { Model, PopulateOption, PopulateOptions, QueryFilter, QueryOptions } from "mongoose";


export class DataBaseRepo<Type> {
    private model: Model<Type>
    constructor(model: Model<Type>) {
        this.model = model
    }

    // crate 
    create(data: Type) {
        return this.model.create(data)
    }

    // find one with some options
    findOne({ filter, populate, select }: { filter: QueryFilter<Type>, select?: string | null, populate: PopulateOptions | PopulateOptions[] | undefined }) {
        let query = this.model.findOne(filter)
        if (select) {
            query = query.select(select)
        }
        if (populate) {
            query.populate(populate)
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

    //update ==> filter data , options {new:true}
    //findById 

    // deleteOne
    delete({ filter }: { filter: QueryFilter<Type> }) {
        return this.model.deleteOne(filter)
    }
    //deleteMany
    deleteMany({ filter }: { filter: QueryFilter<Type> }) {
        return this.model.deleteMany(filter)
    }
    // findOneAndDelete
    findAndDelete(filter: QueryFilter<Type>) {
        return this.model.findOneAndDelete(filter)
    }
}

