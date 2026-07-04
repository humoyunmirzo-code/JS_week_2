import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { GetSessionDTO, GetSessionsDTO } from '@app/models';
import { groupBy } from '@app/utils';
import { ApiService } from '../../services/api/api.service';

/**
 * Shape of the sessions slice of state.
 */
type SessionsState = {
  /** ID of the session currently selected by the user. */
  currentSessionID: number | null;
  /** Whether the sessions list is being fetched. */
  isLoading: boolean;
  /** Error message from the last failed request, if any. */
  error: string | null;
  /** All screening sessions loaded from the API. */
  sessions: GetSessionDTO[];
};

const initialState: SessionsState = {
  currentSessionID: null,
  isLoading: false,
  error: null,
  sessions: [],
};

/**
 * Signal store responsible for movie screening sessions.
 *
 * Responsibilities:
 *  - loading the sessions list from the API (`init`);
 *  - tracking the currently selected session (`setCurrentSession`);
 *  - exposing derived data (grouping by movie, current session, count) via computed signals.
 */
export const SessionsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    /**
     * Sessions grouped by their `movieId`.
     * Used by the sessions page to render sessions under each movie.
     */
    sessionsByMovieId: computed(() =>
      groupBy(
        store.sessions().filter((session) => session.movieId !== undefined),
        (session) => session.movieId as number,
      ),
    ),

    /** The session matching `currentSessionID`, or `null` when nothing is selected. */
    currentSession: computed(() => {
      const id = store.currentSessionID();
      return id === null ? null : (store.sessions().find((session) => session.id === id) ?? null);
    }),

    /** Total number of loaded sessions. */
    sessionsCount: computed(() => store.sessions().length),
  })),
  withMethods((store, apiService = inject(ApiService)) => ({
    /**
     * Loads the sessions list from the API and stores it in state.
     * Called once on application startup by `InitService`.
     */
    init(): void {
      patchState(store, { isLoading: true, error: null });

      apiService.getSessions().subscribe({
        next: (sessions: GetSessionsDTO) => {
          patchState(store, {
            isLoading: false,
            sessions: sessions.content ?? [],
          });
        },
        error: () => {
          patchState(store, {
            isLoading: false,
            error: 'Failed to load sessions.',
          });
        },
      });
    },

    /** Selects a session by its ID (pass `null` to clear the selection). */
    setCurrentSession(sessionID: number | null): void {
      patchState(store, { currentSessionID: sessionID });
    },
  })),
);
