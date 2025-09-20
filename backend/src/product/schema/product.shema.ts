import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';

@Schema()
export class Product {
  @ApiProperty({ example: 'Apple iPhone 15' })
  @Prop({ required: true, unique: true })
  name: string;

  @ApiProperty({
    example: 'Latest model of Apple iPhone with advanced features',
  })
  @Prop()
  description?: string;

  @ApiProperty({ example: '999.99' })
  @Prop({ required: true })
  price: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
