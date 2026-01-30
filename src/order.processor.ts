import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";

@Processor("orders")
export class OrderProcessor extends WorkerHost{
    async process(job: Job) {
        console.log("Job id is ",job.id);
    }

}