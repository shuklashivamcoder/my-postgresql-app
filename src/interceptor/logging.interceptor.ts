import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { time } from 'console';
import { Observable, tap } from 'rxjs';

@Injectable()
export class logginInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {

    const cxt = context.switchToHttp();
    const request = cxt.getRequest();
    const {method, url} = request
    console.log(method, url,)

    return next.handle().pipe(tap((result)=>{
        console.log(result)
    }));
  }
}
