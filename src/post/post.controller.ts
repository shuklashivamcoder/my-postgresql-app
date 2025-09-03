import { Body, Controller, Post, UseGuards, UseInterceptors, Get, Query, Req, Param, Put, Delete} from '@nestjs/common';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/post.dto';
import { logginInterceptor } from 'src/interceptor/logging.interceptor';
import { ResponseInterceptor } from 'src/interceptor/response.interceptor';
import { Roles } from 'guard/roles.decorator';
import { ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { UpdatePostDto } from './dto/update-post.dto';
import { CacheInterceptor } from '@nestjs/cache-manager';


@Controller('post')
@UseInterceptors(CacheInterceptor, logginInterceptor, ResponseInterceptor)
export class PostController {
  constructor(private readonly postService: PostService) {}

  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'paginate', required: false, type: String, example: 'true' })
  @ApiOperation({ summary: "get all post any one can access" })
  @Get('allpost')
  async getallpost(@Query('page') page: number = 1, @Query('limit') limit: number = 10, @Query('search') search?: string, @Query('paginate') paginate?: string) {
    const { data, total } = await this.postService.getallpost(page, limit, search, paginate)
    return {
      data: data,
      metadata: {
        page: Number(page),
        limit: Number(limit),
        total: total
      },
      messagecode: 'success'
    }
  }


  @ApiOperation({ summary: "create new post author only || author only create a post" })
  @ApiBearerAuth('bearer-auth')
  @Roles('author')
  @Post('createpost')
  async createnewpost(@Body() data: CreatePostDto, @Req() req) {
    const newpost = await this.postService.createpost(data, req.user)
    return {
      data: newpost,
      messagecode: 'success',
    }
  }

  @ApiOperation({ summary: "get posts with comments any one can access" })
  @Get(':id')
  async getpostwithcomments(@Param('id') id: number) {
    const {data} = await this.postService.getpostwithcomment(id)
    return {
      data: data,
      messagecode: 'success'
    }
  }

  @ApiBearerAuth('bearer-auth')
  @ApiOperation({ summary: "author only update its own post" })
  @Roles('author')
  @Put(':id')
  async updateownpost(@Param('id') id: number, @Body() data: UpdatePostDto, @Req() req) {
    const updateddata = await this.postService.updateownpost(id, data, req.user)
    return {
      data: updateddata,
      messagecode: 'updated successfully'
    }
  }


  @ApiBearerAuth('bearer-auth')
  @ApiOperation({ summary: "admin can delete any post but author can delete only own post" })
  @Roles('admin', 'author')
  @Delete('delete/:id')
  async deleteauthororadminpost(@Param('id') id: number, @Req() req) {
    const data = await this.postService.deletepostonlyadminorauthor(id, req.user)
    return {
      data: data,
      messagecode: 'success'
    }
  }
}

