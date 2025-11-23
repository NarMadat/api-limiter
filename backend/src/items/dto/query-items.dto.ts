import { IsOptional, IsPositive, Max, Min } from 'class-validator';
import { Transform } from 'class-transformer';

export class QueryItemsDto {
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsPositive()
  @Max(1000)
  limit?: number = 20;

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @Min(0)
  offset?: number = 0;
}
