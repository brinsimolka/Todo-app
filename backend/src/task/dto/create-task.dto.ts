import { IsNotEmpty, IsOptional, IsString } from "class-validator"

export class createtaskdto{
    @IsString()
    @IsNotEmpty()
    title:string
    @IsString()
    @IsOptional()
    description?:string


}