import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Apple iPhone 15' })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'Latest model of Apple iPhone with advanced features',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: '999.99' })
  @IsString()
  price: number;
}

export class UpdateProductDto {
  @ApiProperty({ example: 'Apple iPhone 15' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({
    example: 'Latest model of Apple iPhone with advanced features',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: '999.99' })
  @IsString()
  @IsOptional()
  price?: number;
}
