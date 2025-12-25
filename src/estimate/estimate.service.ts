import { Injectable } from '@nestjs/common';
import { PricingService } from '../pricing/pricing.service';
import { TokenizerService } from '../tokenizer/tokenizer.service';
import { EstimateRequestDto } from './dto/estimate-request.dto';
import { EstimateResponseDto } from './dto/estimate-response.dto';

@Injectable()
export class EstimateService {
  constructor(
    private pricingService: PricingService,
    private tokenizerService: TokenizerService,
  ) {}

  estimate(dto: EstimateRequestDto): EstimateResponseDto {
    const estimate = this.pricingService.estimateCostFromMessages(
      dto.provider,
      dto.model,
      dto.messages,
      dto.max_tokens,
    );

    return {
      provider: estimate.provider,
      model: estimate.model,
      inputTokens: estimate.inputTokens,
      outputTokens: estimate.outputTokens,
      inputCost: estimate.inputCost,
      outputCost: estimate.outputCost,
      totalCost: estimate.totalCost,
      currency: estimate.currency,
      outputTokensEstimated: dto.max_tokens,
      note: 'Actual output tokens may be lower',
    };
  }

  /**
   * Get supported providers
   */
  getSupportedProviders() {
    return {
      providers: this.pricingService.getSupportedProviders(),
    };
  }

  /**
   * Get supported models for a provider
   */
  getProviderModels(provider: string) {
    const models = this.pricingService.getSupportedModels(provider);
    return {
      provider,
      models,
    };
  }
}
