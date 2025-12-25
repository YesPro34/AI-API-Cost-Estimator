import { Injectable, BadRequestException } from '@nestjs/common';
import { PRICING_CONFIG } from './pricing.config';
import { TokenizerService } from '../tokenizer/tokenizer.service';

export interface CostEstimate {
  provider: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
  currency: string;
}

const MAX_INPUT_TOKENS = 100000; // Define a maximum limit for input tokens

@Injectable()
export class PricingService {
  constructor(private tokenizerService: TokenizerService) {}

  /**
   * Check if provider and model are supported
   */
  isSupported(provider: string, model: string): boolean {
    const providerConfig = PRICING_CONFIG[provider.toLowerCase()];
    if (!providerConfig) return false;
    return !!providerConfig[model.toLowerCase()];
  }

  /**
   * Get supported providers
   */
  getSupportedProviders(): string[] {
    return Object.keys(PRICING_CONFIG);
  }

  /**
   * Get supported models for a provider
   */
  getSupportedModels(provider: string): string[] {
    const providerConfig = PRICING_CONFIG[provider.toLowerCase()];
    if (!providerConfig) return [];
    return Object.keys(providerConfig);
  }

  /**
   * Calculate cost estimate based on input/output tokens
   */
  estimateCost(
    provider: string,
    model: string,
    inputTokens: number,
    outputTokens: number = 0,
  ): CostEstimate {
    const normalizedProvider = provider.toLowerCase();
    const normalizedModel = model.toLowerCase();

    if (!this.isSupported(normalizedProvider, normalizedModel)) {
      throw new BadRequestException({
        error: 'MODEL_NOT_SUPPORTED',
        message: `Provider '${provider}' with model '${model}' is not supported yet.`,
        supportedProviders: this.getSupportedProviders(),
      });
    }

    const pricing = PRICING_CONFIG[normalizedProvider][normalizedModel];

    const inputCost = inputTokens * pricing.input;
    const outputCost = outputTokens * pricing.output;
    const totalCost = inputCost + outputCost;

    return {
      provider,
      model,
      inputTokens,
      outputTokens,
      inputCost: parseFloat(inputCost.toFixed(8)),
      outputCost: parseFloat(outputCost.toFixed(8)),
      totalCost: parseFloat(totalCost.toFixed(8)),
      currency: 'USD',
    };
  }

  /**
   * Estimate cost from message content
   */
  estimateCostFromMessages(
    provider: string,
    model: string,
    messages: Array<{ role: string; content: string }>,
    maxTokens?: number,
  ): CostEstimate {
    const normalizedProvider = provider.toLowerCase();
    const normalizedModel = model.toLowerCase();

    if (!this.isSupported(normalizedProvider, normalizedModel)) {
      throw new BadRequestException({
        error: 'MODEL_NOT_SUPPORTED',
        message: `Provider '${provider}' with model '${model}' is not supported yet.`,
        supportedProviders: this.getSupportedProviders(),
      });
    }

    if (messages.length === 0) {
      throw new BadRequestException({
        error: 'NO_MESSAGES_PROVIDED',
        message: `At least one message must be provided to estimate cost.`,
      });
    }
    // Count input tokens from messages
    const inputTokens = this.tokenizerService.countMessages(messages, model);

    if (inputTokens > MAX_INPUT_TOKENS) {
      throw new BadRequestException('Input too large');
    }

    // Estimate output tokens if provided, otherwise default to 0
    let outputTokens = 0;
    if (maxTokens) {
      outputTokens = Math.min(maxTokens, 4096); // cap estimation
    }

    return this.estimateCost(provider, model, inputTokens, outputTokens);
  }
}
