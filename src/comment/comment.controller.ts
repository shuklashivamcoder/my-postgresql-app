import { Controller, Get, Param, Post, Body, UseInterceptors, UseGuards, Req , Put, Delete} from '@nestjs/common';
import { CommentService } from './comment.service';
import { createcommentdto } from './dto/comment.dto';
import { logginInterceptor } from 'src/interceptor/logging.interceptor';
import { ResponseInterceptor } from 'src/interceptor/response.interceptor';
import { Roles } from 'guard/roles.decorator';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@Controller('comment')
@UseInterceptors(logginInterceptor, ResponseInterceptor)
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

@ApiOperation({summary: "get specfic post by id to comment", description: "it will just show you, the post if you want to comment go below api"})
@Get('post/:id')
async  getposttocommentbyid(@Param('id') id: number){
 const data =  await this.commentService.getpostbyidtocomment(id)
 return {
  data: data,
  messagecode: 'success'
 }
  }

  @ApiBearerAuth("bearer-auth")
  @ApiOperation({summary: " write the post id and comment it you can comment here", description: "write your comment"})
  @Post(':id')
  @Roles('reader', 'author')
  async commentonpost( @Param('id') id: number, @Body() data: createcommentdto, @Req() req){
     const alldata = await this.commentService.commentonpost(id, data, req.user)
     return {
      data: alldata,
      messagecode: 'success'
     }
  }

  @ApiBearerAuth('bearer-auth')
  @ApiOperation({summary: "only author and reader can delete only own comment not other", description:"only for author and reader to delete"})
  @Roles('reader', 'author')
  @Delete('delete/:id')
  async deletecomment(@Param('id') id: number, @Req() req){
    const data = await this.commentService.deletecommentonpost(id, req.user)
     return {
      data: data,
      messagecode: 'success'
     }
  }

  @ApiBearerAuth('bearer-auth')
  @ApiOperation({summary: "for admin only", description: "only for admin to delete"})
  @Roles('admin')
  @Delete('admin/delete/:id')
  async admincandeleteanycomment(@Param('id') id: number, @Req() req){
    const data = await this.commentService.adminwilldeletecomment(id, req.user)
  }

}
