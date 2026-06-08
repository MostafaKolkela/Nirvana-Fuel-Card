import {Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { paymentType } from 'src/common/types/types';


@Schema({ timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } })
export class Form {
  @Prop({ type: String, required: true})
  firstName: string;

  @Prop({ type: String, required: true})
  lastName: string;

  @Prop({ type: String, required: true, unique: true })
  lastName: string;

  @Prop({ type: String, required: true})
  companyName: string;

  @Prop({ type: String, required: true, unique: true })
  email: string;

  @Prop({ type: String, required: true, unique: true })
  MC: string;

  @Prop({ type: Number, required: true})
  Trucks: number;

  @Prop({ type: String, enum: paymentType, required: true})
  paymentType: paymentType;

}

export const FormSchema = SchemaFactory.createForClass(Form);

export type FormDocument = HydratedDocument<Form>;
