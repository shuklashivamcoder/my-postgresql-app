import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import {  Observable } from 'rxjs';
import * as jwt from 'jsonwebtoken';
import { Request } from 'express'
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SupabaseAuthGuard implements CanActivate {
  constructor(private readonly ConfigService: ConfigService){}
  canActivate( context: ExecutionContext ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const authheaders = request.headers['authorization'];
    if(!authheaders || !authheaders.startsWith('Bearer')){
      throw new UnauthorizedException('No token provided')
    }

    const token = authheaders.split(' ')[1];
    const jwtsecret = this.ConfigService.get<string>('JWT_SUPABASE_SECRET')
    if(!jwtsecret){
      throw new UnauthorizedException('jwt secret key not found')
    }
    try{
      const decoded = jwt.verify(token, jwtsecret)
      request['user'] = decoded;
      return true

 return true;
    }catch(error){
      throw new UnauthorizedException('invalid token and catch error while authentication')
    }
   
  }
}
