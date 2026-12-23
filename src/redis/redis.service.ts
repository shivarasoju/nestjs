
import {
  Injectable,
  OnModuleDestroy,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly client: Redis;

  constructor(private configService: ConfigService) {
    this.client = new Redis(
      this.configService.get<string>('REDIS_URL') ??
        'redis://localhost:6379',
    );

    this.client.on('error', (error) => {
      console.error('Redis connection error:', error);
    });
  }

  async get(key: string) {
    return this.client.get(key);
  }

  async set(key: string, value: string, ttl = 60) {
    return this.client.set(key, value, 'EX', ttl);
  }

  async del(key: string) {
    return this.client.del(key);
  }


async deleteByPattern(pattern: string) {
  let cursor = '0';

  do {
    const [nextCursor, keys] = await this.client.scan(
      cursor,
      'MATCH',
      pattern,
      'COUNT',
      100,
    );

    cursor = nextCursor;

    if (keys.length > 0) {
      await this.client.del(...keys);
    }
  } while (cursor !== '0');
}


  async onModuleDestroy() {
    await this.client.quit();
  }
}
