import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class createrefreshtokendto{

    @ApiProperty({example: "refreshtoken required", description:"something like this: sjbdhbdhvsdhvs"})
    @IsNotEmpty()
    @IsString()
    refreshtoken: string
}