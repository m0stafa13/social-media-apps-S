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
}
exports.DataBaseRepo = DataBaseRepo;
//# sourceMappingURL=database.Repository.js.map