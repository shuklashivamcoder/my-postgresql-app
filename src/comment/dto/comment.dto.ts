import { IsNotEmpty } from "class-validator"
import { ApiProperty } from "@nestjs/swagger"

export class createcommentdto{

    @ApiProperty({ example:'content required', description: 'comment on it' })
    @IsNotEmpty()
    comment: string

}