import {IsEmail, IsEnum, IsString, MaxLength, MinLength, IsNumber } from "class-validator";
import { paymentType } from "src/common/types/types";

export class CreateFormDto {

    @IsString()
    @MaxLength(25)
    @MinLength(2)
    firstName: string;

    @IsString()
    @MaxLength(25)
    @MinLength(2)
    lastName: string;

    @IsEmail()
    email: string;

    @IsString()
    phone: string;

    @IsString()
    companyName: string;

    @IsString()
    MC: string;

    @IsNumber()
    Trucks: number;

    @IsEnum(paymentType)
    paymentType: paymentType;

}
