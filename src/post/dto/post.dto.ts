// import { IsNotEmpty , IsOptional, IsIn } from "class-validator";


// export class createpostdto{

//     @IsNotEmpty()
//     title: string;

//     @IsNotEmpty()
//     content:string;

//     @IsOptional()
//     @IsIn(['draft', 'published'])
//     status?: string;
// }

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsIn } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'My first post', description: 'Title of the post' })
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'This is the content of the post', description: 'Main content' })
  @IsNotEmpty()
  content: string;

  @ApiProperty({
    example: 'draft',
    enum: ['draft', 'published'],
    description: 'Status of the post',
    required: false,
  })
  @IsOptional()
  @IsIn(['draft', 'published'])
  status?: string;
}
