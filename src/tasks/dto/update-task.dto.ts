
import { IsOptional, IsString, IsIn, MaxLength } from "class-validator";

export class UpdateTaskDto {

    @IsOptional()
    @IsIn(['PENDING', 'DONE']) 
    status?: 'PENDING' | 'DONE';

    @IsString()
    @IsOptional()
    @MaxLength(50)
    title: string;

    @IsString() 
    @IsOptional()
    @MaxLength(200)
    desc?: string;
}