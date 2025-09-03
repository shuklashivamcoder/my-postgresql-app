import {  Module ,} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesModule } from './roles/roles.module';
import { PostModule } from './post/post.module';
import { CommentModule } from './comment/comment.module';
import { max } from 'class-validator';
import { CacheModule } from '@nestjs/cache-manager'



@Module({
  imports: [
    CacheModule.register({
 ttl: 5,
 max: 100
    }),
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.SUPABASE_URI,
      autoLoadEntities: true,
      synchronize:true
    }),
    
    UserModule,
    
    RolesModule,
    
    PostModule,
    
    CommentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
