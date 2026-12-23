import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';

import { Observable, tap, map } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('Before Controller');

    const startTime = Date.now();

    return next.handle().pipe(
      tap(() => {
        console.log('After Controller');

        console.log(`Execution Time: ${Date.now() - startTime}ms`);
      }),
    );
  }
}
