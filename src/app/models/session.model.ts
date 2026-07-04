import { Page } from './pagination.model';

/**
 * Language of a movie screening session.
 * Corresponds to the `language` field in GetSessionDTO.
 */
export enum SessionLanguage {
  ENGLISH = 'ENGLISH',
  RUSSIAN = 'RUSSIAN',
  UZBEK = 'UZBEK',
}

/**
 * Screening format of a movie session.
 * Corresponds to the `format` field in GetSessionDTO.
 */
export enum SessionFormat {
  TWO_D = 'TWO_D',
  THREE_D = 'THREE_D',
  IMAX = 'IMAX',
}

/**
 * Response DTO for a movie screening session.
 * Maps to the `GetSessionDTO` schema in the Seats Reservation API.
 */
export interface GetSessionDTO {
  /** Unique identifier of the session. */
  id?: number;
  /** ID of the associated movie. */
  movieId?: number;
  /** Display title of the session. */
  title?: string;
  /** Date of the session (ISO 8601, e.g. "2026-07-15"). */
  date?: string;
  /** Start time of the session (ISO 8601 time, e.g. "19:30:00"). */
  time?: string;
  /** Language of the movie screening. */
  language?: SessionLanguage;
  /** Format of the movie screening. */
  format?: SessionFormat;
}

/** Paginated response containing a list of sessions. */
export type GetSessionsDTO = Page<GetSessionDTO>;
