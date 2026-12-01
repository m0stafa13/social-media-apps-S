"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DBRepository = void 0;
class DBRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    // crate new 
    create(data) {
        return this.model.create(data);
    }
}
exports.DBRepository = DBRepository;
//# sourceMappingURL=database.Repository.js.map