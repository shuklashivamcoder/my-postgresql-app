// interceptors/response.interceptor.ts
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Response } from 'express';
import { timeLog } from 'console';

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, any>
{
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const response = context.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      map((controllerResponse: any) => {
        const {
          data,
          metadata = null,
          messageCode = 'Success',
        } = controllerResponse || {};

        return {
          statusCode: response.statusCode || 200,
          message: messageCode,
          metadata,
          data: data || {},
        };

        
      }),
    );
  }
}
