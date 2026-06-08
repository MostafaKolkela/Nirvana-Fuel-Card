import {Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { Injectable } from "@nestjs/common";
import { Form } from "../model/form.schema";
import { DataBaseRepo } from "./DataBaseRepo";


@Injectable()
export  class FormRepo extends DataBaseRepo<Form>{

    constructor(@InjectModel(Form.name) private _FormModel: Model<Form>){
        super(_FormModel);
    }


}