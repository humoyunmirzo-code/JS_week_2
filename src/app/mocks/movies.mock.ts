import { AgeRatings, Genres, GetMoviesDTO } from '@app/models';

export const MOVIES_MOCK: GetMoviesDTO = {
  content: [
    {
      id: 1,
      title: 'Inception',
      description:
        'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      releaseYear: '2010',
      ageRating: AgeRatings.PG_13,
      rating: 8.8,
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BMjExMjkwNTQ0Nl5BMl5BanBnXkFtZTcwNTY0OTk1Mw@@._V1_QL75_UX298_.jpg',
      genres: [Genres.SCI_FI, Genres.THRILLER, Genres.ACTION],
    },
    {
      id: 2,
      title: 'The Lion King',
      description:
        'A young lion prince is cast out of his pride by his cruel uncle, who claims he killed his own father. He must find the courage to return.',
      releaseYear: '2019',
      ageRating: AgeRatings.G,
      rating: 6.9,
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BZGRiZDZhZjItM2M3ZC00Y2IyLTk3Y2MtMWY5YjliNDFkZTJlXkEyXkFqcGc@._V1_QL75_UX380_CR0,1,380,562_.jpg',
      genres: [Genres.ANIMATION, Genres.FAMILY, Genres.DRAMA],
    },
    {
      id: 3,
      title: 'Joker',
      description:
        'A failed comedian begins a downward spiral into madness following a series of traumatic encounters, transforming into the iconic supervillain.',
      releaseYear: '2019',
      ageRating: AgeRatings.R,
      rating: 8.4,
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BNzY3OWQ5NDktNWQ2OC00ZjdlLThkMmItMDhhNDk3NTFiZGU4XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg',
      genres: [Genres.DRAMA, Genres.CRIME, Genres.THRILLER],
    },
    {
      id: 4,
      title: 'Avengers: Endgame',
      description:
        'After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos\'s actions and restore balance to the universe.',
      releaseYear: '2019',
      ageRating: AgeRatings.PG_13,
      rating: 8.4,
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_QL75_UX380_CR0,0,380,562_.jpg',
      genres: [Genres.ACTION, Genres.ADVENTURE, Genres.SCI_FI],
    },
    {
      id: 5,
      title: 'Interstellar',
      description:
        'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival as Earth faces environmental collapse.',
      releaseYear: '2014',
      ageRating: AgeRatings.PG_13,
      rating: 8.6,
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg',
      genres: [Genres.SCI_FI, Genres.DRAMA, Genres.ADVENTURE],
    },
  ],
  totalElements: 5,
  totalPages: 1,
  first: true,
  last: true,
  numberOfElements: 5,
  size: 10,
  number: 0,
  empty: false,
  sort: { sorted: false, unsorted: true, empty: true },
  pageable: {
    pageNumber: 0,
    pageSize: 10,
    offset: 0,
    paged: true,
    unpaged: false,
    sort: { sorted: false, unsorted: true, empty: true },
  },
};
