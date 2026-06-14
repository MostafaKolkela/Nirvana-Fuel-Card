import { ConflictException, Injectable } from '@nestjs/common';
import { FormRepo } from 'src/DB/repo/form.repo';
import { Form } from 'src/DB/model/form.schema';
import { CreateFormDto } from './form.dto';

@Injectable()
export class FormService {
    constructor(private readonly formRepo: FormRepo) { }

    async create(data: CreateFormDto): Promise<Form> {
        const existingEmail = await this.formRepo.findByEmail(data.email);
        if (existingEmail) {
            throw new ConflictException('Email is already registered');
        }

        const existingPhone = await this.formRepo.findByPhone(data.phone);
        if (existingPhone) {
            throw new ConflictException('Phone number is already registered');
        }

        const existingMC = await this.formRepo.findByMC(data.MC);
        if (existingMC) {
            throw new ConflictException('MC is already registered');
        }

        return this.formRepo.create(data);
    }

    async findAll(): Promise<Form[]> {
        return this.formRepo.findAll();
    }
    
}
