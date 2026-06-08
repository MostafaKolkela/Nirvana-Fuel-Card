import { Body, Controller, Get, Post } from '@nestjs/common';
import { FormService } from './form.service';

@Controller('form')
export class FormController {
    constructor(private readonly formService: FormService) {}

    @Post()
    async createForm(@Body() data: any) {
        return this.formService.create(data);
    }

    @Get()
    async findAll() {
        return this.formService.findAll();
    }

    

    
}
