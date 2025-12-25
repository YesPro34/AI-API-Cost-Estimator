import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): object {
    return {
      name: 'AI Cost Estimator API',
      version: '1.0.0',
      description: 'Estimate AI API costs across multiple providers',
      endpoints: {
        estimate: {
          method: 'POST',
          path: '/estimate',
          description: 'Calculate cost estimate for a given model',
        },
        providers: {
          method: 'GET',
          path: '/estimate/providers',
          description: 'Get list of supported providers',
        },
        providerModels: {
          method: 'GET',
          path: '/estimate/providers/:provider',
          description: 'Get supported models for a provider',
        },
        health: {
          method: 'GET',
          path: '/health',
          description: 'Check API health status',
        },
      },
      docs: 'https://github.com/your-repo/ai-estimator-api',
    };
  }
}
