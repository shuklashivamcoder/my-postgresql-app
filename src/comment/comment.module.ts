import { forwardRef, Module } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CommentController } from './comment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Comment } from './entity/comment.entity';
import { PostModule } from 'src/post/post.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { config } from 'process';
import { RolesModule } from 'src/roles/roles.module';

@Module({
  imports:[TypeOrmModule.forFeature([Comment]), forwardRef(()=> PostModule) , JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>({
        secret: config.get<string>('JWT_SECRET_KEY'),
        signOptions:{ expiresIn: config.get<string>('JWT_EXPIRES')} 
      })
    }), RolesModule],
  controllers: [CommentController],
  providers: [CommentService],
  exports: [TypeOrmModule.forFeature([Comment]), CommentService]
})
export class CommentModule {}
