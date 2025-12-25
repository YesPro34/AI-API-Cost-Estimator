import { IsString, IsArray, IsOptional, IsInt, Min } from 'class-validator';

export class MessageDto {
  @IsString()
  role: string;

  @IsString()
  content: string;
}

export class EstimateRequestDto {
  @IsString()
  provider: string;

  @IsString()
  model: string;

  @IsArray()
  messages: MessageDto[];

  //@IsOptional()
  @IsInt()
  @Min(1)
  max_tokens: number;
}
