export class EstimateResponseDto {
  provider: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
  outputTokensEstimated: number;
  note: string;
  currency: string;
}
