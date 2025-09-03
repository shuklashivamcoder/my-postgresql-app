  import { ApiProperty } from '@nestjs/swagger';
import { IsEmail,  MinLength } from 'class-validator';
  
  export class responserolesdto {

  @ApiProperty({ example: 'john@example.com', description: 'Unique user email' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Pass@123', description: 'Password (min 6 chars)' })
  @MinLength(6)
  password: string;

  }