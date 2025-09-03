import { CanActivate, ExecutionContext, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class GuardGuard implements CanActivate {
  constructor(private reflector: Reflector,
    private jwtservice: JwtService,
    

  ) { }
  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {

    try {
      const requiredroles = this.reflector.get<string[]>('roles', context.getHandler())
      if (!requiredroles) return true

      const request = context.switchToHttp().getRequest()
      const authheader = request.headers['authorization']
      if(!authheader) throw new NotFoundException('berarer token required')
      const token = authheader.split(' ')[1]
     
      if (!token) throw new NotFoundException('token not found')

      const payload = await this.jwtservice.verifyAsync(token)

      console.log(payload)
      if (!requiredroles.includes(payload.role)) {
        throw new ForbiddenException('roles should be [admin, reader, author]')
      }
      request.user = payload
      return true

    } catch (error) {
      throw error
    }



  }
}