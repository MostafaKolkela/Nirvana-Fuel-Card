import { Body, Controller, Get, Post } from '@nestjs/common';
import { FormService } from './form.service';
import { CreateFormDto } from './form.dto';

@Controller('form')
export class FormController {
    constructor(private readonly formService: FormService) {}

    @Post()
    async createForm(@Body() data: CreateFormDto) {
        return this.formService.create(data);
    }

    @Get()
    async findAll() {
        return this.formService.findAll();
    }

    

    
}
