"use strict";
// import { Model } from "mongoose"
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataBaseRepo = void 0;
class DataBaseRepo {
    model;
    constructor(model) {
        this.model = model;
    }
    // crate 
    create(data) {
        return this.model.create(data);
    }
    // find one with some options
    findOne({ filter, populate, select }) {
        let query = this.model.findOne(filter);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query.populate(populate);
        }
        return query;
    }
    // find with some options 
    find({ filter, populate, select }) {
        let query = this.model.find();
        if (filter) {
            query = query.find(filter);
        }
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        return query;
    }
    //update ==> filter data , options {new:true}
    //findById 
    // deleteOne
    delete({ filter }) {
        return this.model.deleteOne(filter);
    }
    //deleteMany
    deleteMany({ filter }) {
        return this.model.deleteMany(filter);
    }
    // findOneAndDelete
    findAndDelete(filter) {
        return this.model.findOneAndDelete(filter);
    }
}
exports.DataBaseRepo = DataBaseRepo;
//# sourceMappingURL=database.Repository.js.map