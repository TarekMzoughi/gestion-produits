import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
  @ApiProperty({ example: 'Laptop' })
  @Prop({ required: true, unique: true, trim: true })
  name: string;

  @ApiProperty({ example: 2500 })
  @Prop({ default: 0, min: 0 })
  price: number;

  @ApiPropertyOptional({ example: 'Portable computer' })
  @Prop()
  description?: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
