import { Module } from '@nestjs/common';
//import { ThrottlerModule } from '@nestjs/throttler';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EstimateModule } from './estimate/estimate.module';
import { PricingModule } from './pricing/pricing.module';
import { TokenizerModule } from './tokenizer/tokenizer.module';
import { HealthController } from './health/health.controller';

@Module({
  imports: [
    // ThrottlerModule.forRoot([
    //   {
    //     ttl: 86400, // 24 hours in seconds
    //     limit: 50, // 50 requests per day
    //   },
    // ]),
    EstimateModule,
    PricingModule,
    TokenizerModule,
  ],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}
