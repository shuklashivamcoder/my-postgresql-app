import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsIn, IsNotEmpty } from 'class-validator';

export class UpdatePostDto {
  @ApiPropertyOptional({ example: 'Updated Title' })
  @IsOptional()
  @IsNotEmpty()
  title?: string;

  @ApiPropertyOptional({ example: 'Updated content of the post' })
  @IsOptional()
  @IsNotEmpty()
  content?: string;

  @ApiPropertyOptional({
    example: 'published',
    enum: ['draft', 'published'],
  })
  @IsOptional()
  @IsIn(['draft', 'published'])
  status?: string;
}
