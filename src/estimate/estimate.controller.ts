import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { EstimateService } from './estimate.service';
import { EstimateRequestDto } from './dto/estimate-request.dto';
import { EstimateResponseDto } from './dto/estimate-response.dto';

@Controller('estimate')
export class EstimateController {
  constructor(private estimateService: EstimateService) {}

  /**
   * POST /estimate
   * Calculate cost estimate for a given model and messages
   */
  @Post()
  estimate(@Body() dto: EstimateRequestDto): EstimateResponseDto {
    return this.estimateService.estimate(dto);
  }

  /**
   * GET /estimate/providers
   * Get list of supported providers
   */
  @Get('providers')
  getProviders() {
    return this.estimateService.getSupportedProviders();
  }

  /**
   * GET /estimate/providers/:provider
   * Get supported models for a provider
   */
  @Get('providers/:provider')
  getProviderModels(@Param('provider') provider: string) {
    return this.estimateService.getProviderModels(provider);
  }
}
