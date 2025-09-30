import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsPositive,
  Max,
  Min,
} from 'class-validator';

enum RoomsID {
  A = 'A',
  B = 'B',
  C = 'C',
}

export class CreateRoomDto {
  @IsEnum(RoomsID)
  id: 'A' | 'B' | 'C';

  @IsInt()
  @IsPositive()
  @Min(5)
  @Max(40)
  @Type(() => Number)
  capacity;

  @IsBoolean()
  @Type(() => Boolean)
  isAvailable;
}
