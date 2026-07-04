import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { GetSeatDTO, GetSeatsDTO, SeatStatus } from '@app/models';
import { groupBy } from '@app/utils';
import { ApiService } from '../../services/api/api.service';

/**
 * A single hall row together with its seats, sorted for rendering.
 */
export type PlacesRow = {
  /** Row number in the hall. */
  row: number;
  /** Seats of the row, ordered by seat number. */
  seats: GetSeatDTO[];
};

/**
 * Shape of the places (seats) slice of state.
 */
type PlacesState = {
  /** Whether the places list is being fetched. */
  isLoading: boolean;
  /** Error message from the last failed request, if any. */
  error: string | null;
  /** All hall places (seats) loaded from the API. */
  places: GetSeatDTO[];
};

const initialState: PlacesState = {
  isLoading: false,
  error: null,
  places: [],
};

/**
 * Signal store responsible for cinema hall places (seats).
 *
 * Responsibilities:
 *  - loading the places list from the API (`init`);
 *  - exposing derived data (row layout and availability statistics) via computed signals.
 */
export const PlacesStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    /**
     * Places grouped into rows and sorted (rows ascending, seats by number),
     * ready to be rendered as a hall seat map.
     */
    rows: computed<PlacesRow[]>(() => {
      const grouped = groupBy(
        store.places().filter((place) => place.row !== undefined),
        (place) => place.row as number,
      );

      return [...grouped.entries()]
        .map(([row, seats]) => ({
          row,
          seats: [...seats].sort((a, b) => (a.number ?? 0) - (b.number ?? 0)),
        }))
        .sort((a, b) => a.row - b.row);
    }),

    /** Total number of places in the hall. */
    totalPlaces: computed(() => store.places().length),

    /** Number of places that can currently be booked. */
    availablePlaces: computed(
      () => store.places().filter((place) => place.isAvailable).length,
    ),

    /** Number of active places that are already taken. */
    occupiedPlaces: computed(
      () =>
        store
          .places()
          .filter((place) => place.status === SeatStatus.ACTIVE && !place.isAvailable).length,
    ),

    /** Number of deactivated places (e.g. under maintenance). */
    deactivatedPlaces: computed(
      () => store.places().filter((place) => place.status === SeatStatus.DEACTIVATED).length,
    ),
  })),
  withMethods((store, apiService = inject(ApiService)) => ({
    /**
     * Loads the places list from the API and stores it in state.
     * Called once on application startup by `InitService`.
     */
    init(): void {
      patchState(store, { isLoading: true, error: null });

      apiService.getSeats().subscribe({
        next: (places: GetSeatsDTO) => {
          patchState(store, {
            isLoading: false,
            places: places.content ?? [],
          });
        },
        error: () => {
          patchState(store, {
            isLoading: false,
            error: 'Failed to load places.',
          });
        },
      });
    },
  })),
);
