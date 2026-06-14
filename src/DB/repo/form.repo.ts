import {Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Injectable } from "@nestjs/common";
import { Form, FormDocument } from "../model/form.schema";
import { DataBaseRepo } from "./DataBaseRepo";


@Injectable()
export  class FormRepo extends DataBaseRepo<Form>{

    constructor(@InjectModel(Form.name) private _FormModel: Model<Form>){
        super(_FormModel);
    }

    async findByEmail(email: string): Promise<FormDocument | null> {
        return this._FormModel.findOne({ email });
    }

    async findByPhone(phone: string): Promise<FormDocument | null> {
        return this._FormModel.findOne({ phone });
    }

    async findByMC(MC: string): Promise<FormDocument | null> {
        return this._FormModel.findOne({ MC });
    }
}