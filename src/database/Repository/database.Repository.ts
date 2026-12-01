import { Model } from "mongoose";


export class DBRepository<TRaw> {

    private readonly model: Model<TRaw>

    constructor(model: Model<TRaw>) {
        this.model = model
    }

    // crate new 
    create(data: TRaw) {
        return this.model.create(data)
    }


}  