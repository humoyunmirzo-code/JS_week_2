/**
 * Query parameters for paginated API requests.
 * Maps to the `Pageable` schema in the Seats Reservation API.
 */
export interface Pageable {
  /** Zero-based page index (min: 0). */
  page?: number;
  /** Number of items per page (min: 1). */
  size?: number;
  /** Sorting criteria in the format `"property,direction"` (e.g. `"date,asc"`). */
  sort?: string[];
}

/**
 * Sort metadata returned within a paginated response.
 * Maps to the `SortObject` schema in the Seats Reservation API.
 */
export interface SortObject {
  /** Whether the sort is empty (no sorting applied). */
  empty?: boolean;
  /** Whether the result set is unsorted. */
  unsorted?: boolean;
  /** Whether the result set is sorted. */
  sorted?: boolean;
}

/**
 * Pageable metadata returned within a paginated response.
 * Maps to the `PageableObject` schema in the Seats Reservation API.
 */
export interface PageableObject {
  /** Offset of the current page (page * size). */
  offset?: number;
  /** Sort metadata. */
  sort?: SortObject;
  /** Whether the pagination is disabled (all records in one request). */
  unpaged?: boolean;
  /** Whether the pagination is enabled. */
  paged?: boolean;
  /** Number of items per page. */
  pageSize?: number;
  /** Zero-based page number. */
  pageNumber?: number;
}

/**
 * Generic paginated response wrapper.
 * Used as the base type for `PageGetSessionDTO` and `PageGetSeatDTO`.
 *
 * @template T - The type of items in the `content` array.
 */
export interface Page<T> {
  /** Total number of elements across all pages. */
  totalElements?: number;
  /** Total number of pages. */
  totalPages?: number;
  /** Whether this is the first page. */
  first?: boolean;
  /** Whether this is the last page. */
  last?: boolean;
  /** Number of elements in the current page. */
  numberOfElements?: number;
  /** Requested page size. */
  size?: number;
  /** Items in the current page. */
  content?: T[];
  /** Zero-based current page number. */
  number?: number;
  /** Sort metadata. */
  sort?: SortObject;
  /** Pageable metadata. */
  pageable?: PageableObject;
  /** Whether the current page has no content. */
  empty?: boolean;
}
