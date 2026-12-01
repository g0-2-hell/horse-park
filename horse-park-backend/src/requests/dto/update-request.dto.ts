import { IsIn, IsString } from 'class-validator';

export const REQUEST_STATUSES = ['NEW', 'CONFIRMED', 'CANCELLED'] as const;
export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export class UpdateRequestDto {
  @IsString()
  @IsIn(REQUEST_STATUSES)
  status: RequestStatus;
}