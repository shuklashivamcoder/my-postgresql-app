// import { Controller, Post, Body, UseInterceptors, Param, Get, Query } from '@nestjs/common';
// import { RolesService } from './roles.service';
// import { createrolesdto } from './dto/roles.dto';
// import { logginInterceptor } from 'src/interceptor/logging.interceptor';
// import { ResponseInterceptor } from 'src/interceptor/response.interceptor';
// import { Roles } from 'guard/roles.decorator';
// import { ApiBearerAuth } from '@nestjs/swagger';


// @Controller('roles')
// @UseInterceptors(logginInterceptor, ResponseInterceptor)
// export class RolesController {
//   constructor(private readonly rolesService: RolesService) {}

// @ApiBearerAuth('bearer-auth')  
// @Roles('admin')
// @Get('users')
// async getuersdata(
//   @Query('page') page:number = 1,
//   @Query('limit') limit: number = 10
// ){
  
// const { data, total } = await this.rolesService.getalluserdata(page, limit)
//  return {
//   data: data,
//   metadata:{
//     page: Number(page),
//     limit: Number(limit),
//     total: total
//   },
//   messageCode: 'success'
//  }
//  }


//   @Post('register')
//   async createuser(@Body() data: createrolesdto) {
//     const createduser = await this.rolesService.createuser(data)
//     return {
//       data: createduser,
//       metadata: "usercreated successfully",
//       messagecode: "success"
//     }
//   }

//   @Post('login')
//   async loginuser(@Body() data: Partial<createrolesdto>){
//     const loginuser = await this.rolesService.loginuser(data)
//     return{
//       data: loginuser,
//       metadata: "login sucessfull",
//       messagecode: "success"
//     }
//   }

// @Roles('admin')
// @Post('refreshtoken/:id')
// async  generateaccesstoken(@Param('id') id: number, @Body() refreshtoken: string){
//     const genreateaccesstoken = await this.rolesService.refreshtoken(id, refreshtoken)
//     return {
//       data: genreateaccesstoken,
//       metadata: "accesstoken",
//       messagecode: "success"
//     }
//   }
// }







import { Controller, Post, Body, UseInterceptors, Param, Get, Query } from '@nestjs/common';
import { RolesService } from './roles.service';
import { createrolesdto } from './dto/roles.dto';
import { logginInterceptor } from 'src/interceptor/logging.interceptor';
import { ResponseInterceptor } from 'src/interceptor/response.interceptor';
import { Roles } from 'guard/roles.decorator';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { responserolesdto } from './dto/login.dto';
import { createrefreshtokendto } from './dto/refreshtoken.dto';
import { CacheInterceptor } from '@nestjs/cache-manager';

@ApiTags('Roles')  // 👈 groups endpoints in Swagger UI
@Controller('roles')
@UseInterceptors(CacheInterceptor, logginInterceptor, ResponseInterceptor)
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @ApiBearerAuth('bearer-auth')
  @Roles('admin')
  @Get('users')
  @ApiOperation({ summary: 'Get all users with pagination admin only' })
  @ApiResponse({ status: 200, description: 'Users fetched successfully' })
  async getuersdata(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    const { data, total } = await this.rolesService.getalluserdata(page, limit);
    return {
      data,
      metadata: { page: Number(page), limit: Number(limit), total },
      messageCode: 'success',
    };
  }

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  async createuser(@Body() data: createrolesdto) {
    const createduser = await this.rolesService.createuser(data);
    return {
      data: createduser,
      metadata: 'user created successfully',
      messagecode: 'success',
    };
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  async loginuser(@Body() data: responserolesdto) {
    const loginuser = await this.rolesService.loginuser(data);
    return {
      data: loginuser,
      metadata: 'login successful',
      messagecode: 'success',
    };
  }

  @ApiBearerAuth('bearer-auth')
  @Roles('admin')
  @Post('refreshtoken/:id')
  @ApiOperation({ summary: 'Generate new access token from refresh token admin only' })
  @ApiResponse({ status: 200, description: 'Access token generated' })
  async generateaccesstoken(
    @Param('id') id: number,
    @Body() Body: createrefreshtokendto,
  ) {
    const genreateaccesstoken = await this.rolesService.refreshtoken(id, Body.refreshtoken);
    return {
      data: genreateaccesstoken,
      metadata: 'accesstoken',
      messagecode: 'success',
    };
  }
}











// import { 
//   Controller, Post, Body, UseInterceptors, Param, Get, UseGuards, Query 
// } from '@nestjs/common';
// import { RolesService } from './roles.service';
// import { createrolesdto } from './dto/roles.dto';
// import { logginInterceptor } from 'src/interceptor/logging.interceptor';
// import { ResponseInterceptor } from 'src/interceptor/response.interceptor';
// import { GuardGuard } from '../../guard/guard.guard';
// import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam, ApiBearerAuth } from '@nestjs/swagger';

// @ApiTags('Roles')
// @Controller('roles')
// @UseInterceptors(logginInterceptor, ResponseInterceptor)
// export class RolesController {
//   constructor(private readonly rolesService: RolesService) {}

//   @Get('users')
//   @UseGuards(GuardGuard)
//   @ApiBearerAuth()
//   @ApiOperation({ summary: 'Get all users' })
//   @ApiQuery({ name: 'page', required: false, example: 1 })
//   @ApiQuery({ name: 'limit', required: false, example: 10 })
//   @ApiResponse({ status: 200, description: 'List of users with pagination' })
//   async getuersdata(
//     @Query('page') page: number = 1,
//     @Query('limit') limit: number = 10,
//   ) {
//     const { data, total } = await this.rolesService.getalluserdata(page, limit);
//     return {
//       data,
//       metadata: { page: Number(page), limit: Number(limit), total },
//       messageCode: 'success',
//     };
//   }

//   @Post('register')
//   @ApiOperation({ summary: 'Register a new user' })
//   @ApiResponse({ status: 201, description: 'User created successfully' })
//   async createuser(@Body() data: createrolesdto) {
//     const createduser = await this.rolesService.createuser(data);
//     return {
//       data: createduser,
//       metadata: 'user created successfully',
//       messagecode: 'success',
//     };
//   }

//   @Post('login')
//   @ApiOperation({ summary: 'Login user' })
//   @ApiResponse({ status: 200, description: 'Login successful' })
//   async loginuser(@Body() data: Partial<createrolesdto>) {
//     const loginuser = await this.rolesService.loginuser(data);
//     return {
//       data: loginuser,
//       metadata: 'login successful',
//       messagecode: 'success',
//     };
//   }

//   @Post(':id')
//   @ApiOperation({ summary: 'Generate access token using refresh token' })
//   @ApiParam({ name: 'id', example: 1, description: 'User ID' })
//   @ApiResponse({ status: 200, description: 'Access token generated' })
//   async generateaccesstoken(
//     @Param('id') id: number,
//     @Body() refreshtoken: string,
//   ) {
//     const genreateaccesstoken = await this.rolesService.refreshtoken(id, refreshtoken);
//     return {
//       data: genreateaccesstoken,
//       metadata: 'accesstoken',
//       messagecode: 'success',
//     };
//   }
// }
