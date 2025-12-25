import { Module } from '@nestjs/common';
import { PricingService } from './pricing.service';
import { TokenizerModule } from '../tokenizer/tokenizer.module';

@Module({
  imports: [TokenizerModule],
  providers: [PricingService],
  exports: [PricingService],
})
export class PricingModule {}
