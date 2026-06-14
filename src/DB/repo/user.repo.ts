import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';
import { User, UserDocument } from '../model/user.schema';
import { DataBaseRepo } from './DataBaseRepo';

@Injectable()
export class UserRepo extends DataBaseRepo<User> {
  constructor(@InjectModel(User.name) private _UserModel: Model<User>) {
    super(_UserModel);
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this._UserModel.findOne({ email });
  }
}
