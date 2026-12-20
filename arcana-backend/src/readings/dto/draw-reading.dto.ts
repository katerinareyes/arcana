import {
    IsDateString,
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
} from 'class-validator';

export class DrawReadingDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(80)
    name: string;

    birthDate: string;

    @IsOptional()
    @IsString()
    @MaxLength(500)
    question?: string;
}
