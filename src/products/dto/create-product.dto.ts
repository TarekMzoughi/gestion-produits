import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Laptop' })
  name: string;

  @ApiProperty({ example: 2500 })
  price: number;

  @ApiPropertyOptional({ example: 'Portable computer' })
  description?: string;
}
