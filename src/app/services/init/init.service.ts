import { inject, Injectable } from '@angular/core';
import { MoviesStore } from '../../stores/movies/movies.store';
import { SessionsStore } from '../../stores/sessions/sessions.store';
import { PlacesStore } from '../../stores/places/places.store';

/**
 * Application bootstrap service.
 *
 * Triggers the initial data load for every signal store exactly once
 * when the root component is initialized (see `App.ngOnInit`).
 */
@Injectable({
  providedIn: 'root',
})
export class InitService {
  private readonly moviesStore = inject(MoviesStore);
  private readonly sessionsStore = inject(SessionsStore);
  private readonly placesStore = inject(PlacesStore);

  /** Kicks off the initial data load for all stores. */
  init(): void {
    this.moviesStore.init();
    this.sessionsStore.init();
    this.placesStore.init();
  }
}
