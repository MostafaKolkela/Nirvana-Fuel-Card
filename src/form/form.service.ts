import { Injectable } from '@nestjs/common';
import { FormRepo } from 'src/DB/repo/form.repo';
import { Form } from 'src/DB/model/form.schema';
import { CreateFormDto } from './form.dto';

@Injectable()
export class FormService {
    constructor(private readonly formRepo: FormRepo) { }

    async create(data: CreateFormDto): Promise<Form> {
        return this.formRepo.create(data);
    }

    async findAll(): Promise<Form[]> {
        return this.formRepo.findAll();
    }
    
}
