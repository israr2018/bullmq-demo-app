import { Controller, Get,Post,Body } from '@nestjs/common';
import { AppService } from './app.service';
import { InjectQueue } from '@nestjs/bullmq';
import { Job, Queue } from 'bullmq';

@Controller()
export class AppController {
  constructor(
   @InjectQueue("orders")
    private readonly ordersQueue:Queue,
    private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post()
  async process(@Body() body:{order_id:string, amount:number}){

    await this.ordersQueue.add("process-order",body);

    return "job is added!"


  } 
}
