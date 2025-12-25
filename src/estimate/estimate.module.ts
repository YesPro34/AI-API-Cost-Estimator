import { Module } from '@nestjs/common';
import { EstimateController } from './estimate.controller';
import { EstimateService } from './estimate.service';
import { PricingModule } from '../pricing/pricing.module';
import { TokenizerModule } from '../tokenizer/tokenizer.module';

@Module({
  imports: [PricingModule, TokenizerModule],
  controllers: [EstimateController],
  providers: [EstimateService],
})
export class EstimateModule {}
