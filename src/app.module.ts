import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BullModule } from '@nestjs/bullmq';
import { OrderProcessor } from './order.processor';

@Module({
  imports: [  ConfigModule.forRoot({ isGlobal: true }),
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        connection: {
          url: configService.get<string>('REDIS_URL'),
          maxRetriesPerRequest: null,
          enableOfflineQueue: false,
        },
      }),
    }),
  BullModule.registerQueue({name:"orders"})

],
  controllers: [AppController],
  providers: [AppService,OrderProcessor],
})
export class AppModule {}

// host: 'localhost',
// port: 6379,
//process.env.REDIS_URL,
