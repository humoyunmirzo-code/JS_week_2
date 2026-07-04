import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GetMovieDTO, GetSeatDTO, GetSessionDTO, SeatStatus } from '@app/models';
import { MoviesStore, PlacesStore, SessionsStore } from '@app/stores';
import {
  formatSessionTime,
  SESSION_FORMAT_LABELS,
  SESSION_LANGUAGE_LABELS,
} from '@app/utils';

/**
 * A movie together with all of its screening sessions.
 * Built by joining `SessionsStore` data with `MoviesStore` data.
 */
type MovieSessionsGroup = {
  movie: GetMovieDTO | null;
  sessions: GetSessionDTO[];
};

/**
 * Sessions page.
 *
 * Displays:
 *  - every movie with its screening sessions (date, time, format, language);
 *  - a hall overview with seat availability statistics and a seat map.
 */
@Component({
  selector: 'app-sessions',
  imports: [RouterLink],
  templateUrl: './sessions.component.html',
  styleUrl: './sessions.component.scss',
  standalone: true,
})
export class SessionsComponent {
  private readonly moviesStore = inject(MoviesStore);
  private readonly sessionsStore = inject(SessionsStore);
  private readonly placesStore = inject(PlacesStore);

  /** Enum → label maps and helpers used by the template. */
  protected readonly formatLabels = SESSION_FORMAT_LABELS;
  protected readonly languageLabels = SESSION_LANGUAGE_LABELS;
  protected readonly formatTime = formatSessionTime;

  /** True while any of the stores is still loading its data. */
  protected readonly isLoading = computed(
    () =>
      this.moviesStore.isLoading() ||
      this.sessionsStore.isLoading() ||
      this.placesStore.isLoading(),
  );

  /** First error reported by any store (or `null` when everything succeeded). */
  protected readonly error = computed(
    () => this.moviesStore.error() ?? this.sessionsStore.error() ?? this.placesStore.error(),
  );

  /**
   * Sessions joined with their movies and grouped per movie.
   * Groups are sorted by movie title; sessions inside a group by date and time.
   */
  protected readonly movieGroups = computed<MovieSessionsGroup[]>(() => {
    const moviesById = this.moviesStore.moviesById();

    return [...this.sessionsStore.sessionsByMovieId().entries()]
      .map(([movieId, sessions]) => ({
        movie: moviesById.get(movieId) ?? null,
        sessions: [...sessions].sort((a, b) =>
          `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`),
        ),
      }))
      .sort((a, b) => (a.movie?.title ?? '').localeCompare(b.movie?.title ?? ''));
  });

  /** Total number of sessions across all movies. */
  protected readonly sessionsCount = this.sessionsStore.sessionsCount;

  /** Hall layout and availability statistics. */
  protected readonly rows = this.placesStore.rows;
  protected readonly totalPlaces = this.placesStore.totalPlaces;
  protected readonly availablePlaces = this.placesStore.availablePlaces;
  protected readonly occupiedPlaces = this.placesStore.occupiedPlaces;
  protected readonly deactivatedPlaces = this.placesStore.deactivatedPlaces;

  /** Maps a seat to the CSS class describing its visual state on the seat map. */
  protected seatClass(seat: GetSeatDTO): string {
    if (seat.status === SeatStatus.DEACTIVATED) {
      return 'seat--deactivated';
    }
    return seat.isAvailable ? 'seat--available' : 'seat--occupied';
  }

  /** Remembers the clicked session before navigating to its details page. */
  protected selectSession(session: GetSessionDTO): void {
    this.sessionsStore.setCurrentSession(session.id ?? null);

    if (session.movieId !== undefined) {
      this.moviesStore.setCurrentMovie(session.movieId);
    }
  }
}
