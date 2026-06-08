import {
    HydratedDocument,
    Model,
} from 'mongoose';
export abstract class DataBaseRepo<TDocument> {
    constructor(private readonly model: Model<TDocument>) { }

    async create(
        data: Partial<TDocument>,
    ): Promise<HydratedDocument<TDocument>> {
        return this.model.create(data);
    }

    async findAll(): Promise<TDocument[]> {
        return this.model.find();
    }

}
