import { Page } from "./pagination.model";

export interface GetMovieDTO {
  id: number;
  title: string;
  description: string;
  releaseYear: string;
  ageRating: AgeRatings;
  rating: number;
  posterUrl: string;
  genres: Genres[];
}

export type GetMoviesDTO = Page<GetMovieDTO>;

export enum AgeRatings {
    G = 'G',
    PG = 'PG',
    PG_13 = 'PG-13',
    R = 'R',
    NC_17 = 'NC-17',
}

export enum Genres {
    ACTION = 'Action',
    COMEDY = 'Comedy',
    DRAMA = 'Drama',
    HORROR = 'Horror',
    ROMANCE = 'Romance',
    SCI_FI = 'Sci-Fi',
    THRILLER = 'Thriller',
    ANIMATION = 'Animation',
    DOCUMENTARY = 'Documentary',
    FANTASY = 'Fantasy',
    MYSTERY = 'Mystery',
    ADVENTURE = 'Adventure',
    CRIME = 'Crime',
    FAMILY = 'Family',
    MUSICAL = 'Musical',
    WAR = 'War',
    WESTERN = 'Western',
}