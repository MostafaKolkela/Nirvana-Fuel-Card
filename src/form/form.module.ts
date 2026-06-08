import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Form, FormSchema } from 'src/DB/model/form.schema';
import { FormRepo } from 'src/DB/repo/form.repo';
import { FormService } from './form.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Form.name, schema: FormSchema }])],
  providers: [FormRepo, FormService],
  exports: [FormRepo, FormService],
})
export class FormModule {}
