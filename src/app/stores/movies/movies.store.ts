import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { GetMovieDTO, GetMoviesDTO } from '@app/models';
import { ApiService } from '../../services/api/api.service';

/**
 * Shape of the movies slice of state.
 */
type MoviesState = {
  /** ID of the movie currently selected by the user (e.g. on the session page). */
  currentMovieID: number | null;
  /** Whether the movies list is being fetched. */
  isLoading: boolean;
  /** Error message from the last failed request, if any. */
  error: string | null;
  /** All movies loaded from the API. */
  movies: GetMovieDTO[];
};

const initialState: MoviesState = {
  currentMovieID: null,
  isLoading: false,
  error: null,
  movies: [],
};

/**
 * Signal store responsible for movie-related data.
 *
 * Responsibilities:
 *  - loading the movies list from the API (`init`);
 *  - tracking the currently selected movie (`setCurrentMovie`);
 *  - exposing derived data (lookup map, current movie, count) via computed signals.
 */
export const MoviesStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    /** Fast `id → movie` lookup used to join sessions with their movies. */
    moviesById: computed(() => {
      const map = new Map<number, GetMovieDTO>();
      for (const movie of store.movies()) {
        map.set(movie.id, movie);
      }
      return map;
    }),

    /** The movie matching `currentMovieID`, or `null` when nothing is selected. */
    currentMovie: computed(() => {
      const id = store.currentMovieID();
      return id === null ? null : (store.movies().find((movie) => movie.id === id) ?? null);
    }),

    /** Total number of loaded movies. */
    moviesCount: computed(() => store.movies().length),
  })),
  withMethods((store, apiService = inject(ApiService)) => ({
    /**
     * Loads the movies list from the API and stores it in state.
     * Called once on application startup by `InitService`.
     */
    init(): void {
      patchState(store, { isLoading: true, error: null });

      apiService.getMovies().subscribe({
        next: (movies: GetMoviesDTO) => {
          patchState(store, {
            isLoading: false,
            movies: movies.content ?? [],
          });
        },
        error: () => {
          patchState(store, {
            isLoading: false,
            error: 'Failed to load movies.',
          });
        },
      });
    },

    /** Selects a movie by its ID (pass `null` to clear the selection). */
    setCurrentMovie(movieID: number | null): void {
      patchState(store, { currentMovieID: movieID });
    },
  })),
);
