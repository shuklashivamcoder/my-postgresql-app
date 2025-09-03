import { forwardRef, Module } from '@nestjs/common';
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './entity/post.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { CommentModule } from 'src/comment/comment.module';
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.register({
      ttl: 5,
      max: 100
    }),
    TypeOrmModule.forFeature([Post]), JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>({
        secret: config.get<string>('JWT_SECRET_KEY'),
        signOptions:{ expiresIn: config.get<string>('JWT_EXPIRES')} 
      })
    }), forwardRef(()=> CommentModule)],
  controllers: [PostController],
  providers: [PostService],
  exports: [TypeOrmModule.forFeature([Post])]
})
export class PostModule {}
