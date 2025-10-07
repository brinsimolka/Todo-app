import { IsNotEmpty, IsOptional, IsString } from "class-validator"

export class edittaskdto{
    @IsString()
    @IsNotEmpty()
    @IsOptional()
    title?:string
    @IsString()
    @IsOptional()
    description?:string


}