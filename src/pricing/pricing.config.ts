export interface ModelPricing {
  input: number;
  output: number;
}

export interface ProviderPricing {
  [modelName: string]: ModelPricing;
}

export const PRICING_CONFIG: { [provider: string]: ProviderPricing } = {
  openai: {
    'gpt-5.2': {
      input: 1.75 / 1_000_000,
      output: 14.0 / 1_000_000,
    },
    'gpt-5-mini': {
      input: 0.25 / 1_000_000,
      output: 2.0 / 1_000_000,
    },
    'gpt-4.1': {
      input: 3.0 / 1_000_000,
      output: 12.0 / 1_000_000,
    },
    'gpt-4.1-mini': {
      input: 0.8 / 1_000_000,
      output: 3.2 / 1_000_000,
    },
  },
  //   anthropic: {
  //     'claude-3-opus': {
  //       input: 0.015 / 1000,
  //       output: 0.075 / 1000,
  //     },
  //     'claude-3-sonnet': {
  //       input: 0.003 / 1000,
  //       output: 0.015 / 1000,
  //     },
  //     'claude-3-haiku': {
  //       input: 0.00025 / 1000,
  //       output: 0.00125 / 1000,
  //     },
  //   },
  //   google: {
  //     'gemini-pro': {
  //       input: 0.0005 / 1000,
  //       output: 0.0015 / 1000,
  //     },
  //   },
  //   cohere: {
  //     'command': {
  //       input: 0.0001 / 1000,
  //       output: 0.0002 / 1000,
  //     },
  //   },
};
