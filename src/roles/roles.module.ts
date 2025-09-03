import { MiddlewareConsumer, Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { roles } from './entity/roles.entity';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';



@Module({
  imports: [ CacheModule.register({
    ttl: 5,
    max: 100
  }),
    TypeOrmModule.forFeature([roles]), ConfigModule.forRoot(), JwtModule.registerAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (config: ConfigService) =>({
      secret: config.get<string>('JWT_SECRET_KEY'),
      signOptions:{ expiresIn: config.get<string>('JWT_EXPIRES')} 
    })
  })],
  controllers: [RolesController],
  providers: [RolesService],
  exports: [TypeOrmModule.forFeature([roles])]
})
export class RolesModule {}
