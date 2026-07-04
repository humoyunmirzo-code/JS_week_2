import { Page } from './pagination.model';

/**
 * Operational status of a cinema seat/place.
 * Corresponds to the `status` field in GetSeatDTO.
 */
export enum SeatStatus {
  ACTIVE = 'ACTIVE',
  DEACTIVATED = 'DEACTIVATED',
}

/**
 * Response DTO for a cinema seat/place.
 * Maps to the `GetSeatDTO` schema in the Seats Reservation API.
 */
export interface GetSeatDTO {
  /** Unique identifier of the seat. */
  id?: number;
  /** Row number of the seat in the hall. */
  row?: number;
  /** Seat number within the row. */
  number?: number;
  /** Current status of the seat. */
  status?: SeatStatus;
  /** Whether the seat is available for booking. */
  isAvailable?: boolean;
  /** Optional comment about the seat (e.g. "VIP seat", "damaged"). */
  comment?: string;
}

/** Paginated response containing a list of seats/places. */
export type GetSeatsDTO = Page<GetSeatDTO>;
