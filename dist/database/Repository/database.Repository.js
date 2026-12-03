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
    //!finds
    // find one with some options
    findOne({ filter, populate, select }) {
        let query = this.model.findOne(filter);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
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
    // findById 
    findById({ id, select, populate }) {
        let query = this.model.findById(id);
        if (select) {
            query = query.select(select);
        }
        if (populate) {
            query = query.populate(populate);
        }
        return query;
    }
    //! deleteOne
    delete({ filter }) {
        return this.model.deleteOne(filter);
    }
    //deleteMany
    deleteMany({ filter }) {
        return this.model.deleteMany(filter);
    }
    // findOneAndDelete
    findAndDelete({ filter }) {
        return this.model.findOneAndDelete(filter);
    }
    //findByIdAndDelete
    findByIdAndDelete({ id }) {
        return this.model.findByIdAndDelete(id);
    }
    //!update
    // updateOne 
    updateOne({ filter, data }) {
        return this.model.updateOne(filter, data);
    }
    // updateMany 
    updateMany({ filter, data }) {
        return this.model.updateMany(filter, data);
    }
    //findOneAndUpdate
    findAndUpdate({ filter, data, option = { new: true } }) {
        return this.model.findOneAndUpdate(filter, data, option);
    }
    // findByIdAndUpdate
    findByIdAndUpdate({ id, data, option = { new: true } }) {
        return this.model.findByIdAndUpdate(id, data, option);
    }
}
exports.DataBaseRepo = DataBaseRepo;
//# sourceMappingURL=database.Repository.js.map