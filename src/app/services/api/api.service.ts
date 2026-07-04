import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { catchError, delay, map, of } from "rxjs";
import { GetMoviesDTO } from "../../models/movie.model";
import { GetSessionsDTO } from "../../models/session.model";
import { GetSeatsDTO } from "../../models/seat.model";
import { MOVIES_MOCK } from "../../mocks/movies.mock";
import { SEATS_MOCK, SESSIONS_MOCK } from "@app/mocks";


@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly httpClient = inject(HttpClient);

  getMovies() {
    return this.httpClient.get<GetMoviesDTO>('/movies').pipe(
      map((response) => response),
      catchError(() => of(MOVIES_MOCK).pipe(delay(1000)))
    )
  }

  getSessions() {
    return this.httpClient.get<GetSessionsDTO>('/sessions').pipe(
      map((response) => response),
      catchError(() => of(SESSIONS_MOCK).pipe(delay(1000)))
    )
  }

  getSeats() {
    return this.httpClient.get<GetSeatsDTO>('/places').pipe(
      map((response) => response),
      catchError(() => of(SEATS_MOCK).pipe(delay(1000)))
    )
  }
}