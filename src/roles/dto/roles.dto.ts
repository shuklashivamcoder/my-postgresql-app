import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, MinLength } from 'class-validator';

export class createrolesdto {
  @ApiProperty({ example: 'John Doe', description: 'Full name of the user' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'john@example.com', description: 'Unique user email' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Pass@123', description: 'Password (min 6 chars)' })
  @MinLength(6)
  password: string;

  @ApiProperty({
    example: 'reader',
    enum: ['admin', 'author', 'reader'],
    description: 'User role',
  })
  @IsEnum(['admin', 'author', 'reader'])
  role: string;
}
