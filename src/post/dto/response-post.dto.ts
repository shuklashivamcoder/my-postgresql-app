import { ApiProperty } from '@nestjs/swagger';

export class PostResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'My first post' })
  title: string;

  @ApiProperty({ example: 'This is the content of the post' })
  content: string;

  @ApiProperty({ example: 'draft' })
  status: string;

  @ApiProperty({ example: '2025-09-01T12:00:00Z' })
  createdAt: Date;

  @ApiProperty({ example: '2025-09-01T12:30:00Z' })
  updatedAt: Date;

  @ApiProperty({ example: 1, description: 'Author ID' })
  userId: number;
}
