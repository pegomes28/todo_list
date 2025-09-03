
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateTaskDto {

    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    title: string;

    @IsString() //Preço não pode ser negativo
    desc: string;
}