import { GetSeatsDTO, SeatStatus } from '@app/models';

/**
 * Mock seat map for Cinema Hall 1.
 * Layout: 5 rows × 8 seats = 40 seats total.
 *
 * Row 1–3 : Standard seats
 * Row 4   : VIP seats
 * Row 5   : Mixed – seats 5 & 6 are deactivated (under maintenance)
 */
export const SEATS_MOCK: GetSeatsDTO = {
  content: [
    // ── Row 1 – Standard ────────────────────────────────────────────────
    { id: 1,  row: 1, number: 1, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 2,  row: 1, number: 2, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 3,  row: 1, number: 3, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 4,  row: 1, number: 4, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 5,  row: 1, number: 5, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 6,  row: 1, number: 6, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 7,  row: 1, number: 7, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 8,  row: 1, number: 8, status: SeatStatus.ACTIVE,       isAvailable: true  },

    // ── Row 2 – Standard ────────────────────────────────────────────────
    { id: 9,  row: 2, number: 1, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 10, row: 2, number: 2, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 11, row: 2, number: 3, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 12, row: 2, number: 4, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 13, row: 2, number: 5, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 14, row: 2, number: 6, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 15, row: 2, number: 7, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 16, row: 2, number: 8, status: SeatStatus.ACTIVE,       isAvailable: true  },

    // ── Row 3 – Standard (busiest row) ──────────────────────────────────
    { id: 17, row: 3, number: 1, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 18, row: 3, number: 2, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 19, row: 3, number: 3, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 20, row: 3, number: 4, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 21, row: 3, number: 5, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 22, row: 3, number: 6, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 23, row: 3, number: 7, status: SeatStatus.ACTIVE,       isAvailable: false },
    { id: 24, row: 3, number: 8, status: SeatStatus.ACTIVE,       isAvailable: false },

    // ── Row 4 – VIP ─────────────────────────────────────────────────────
    { id: 25, row: 4, number: 1, status: SeatStatus.ACTIVE,       isAvailable: true,  comment: 'VIP seat' },
    { id: 26, row: 4, number: 2, status: SeatStatus.ACTIVE,       isAvailable: false, comment: 'VIP seat' },
    { id: 27, row: 4, number: 3, status: SeatStatus.ACTIVE,       isAvailable: false, comment: 'VIP seat' },
    { id: 28, row: 4, number: 4, status: SeatStatus.ACTIVE,       isAvailable: true,  comment: 'VIP seat' },
    { id: 29, row: 4, number: 5, status: SeatStatus.ACTIVE,       isAvailable: true,  comment: 'VIP seat' },
    { id: 30, row: 4, number: 6, status: SeatStatus.ACTIVE,       isAvailable: false, comment: 'VIP seat' },
    { id: 31, row: 4, number: 7, status: SeatStatus.ACTIVE,       isAvailable: false, comment: 'VIP seat' },
    { id: 32, row: 4, number: 8, status: SeatStatus.ACTIVE,       isAvailable: true,  comment: 'VIP seat' },

    // ── Row 5 – Mixed (seats 5–6 under maintenance) ─────────────────────
    { id: 33, row: 5, number: 1, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 34, row: 5, number: 2, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 35, row: 5, number: 3, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 36, row: 5, number: 4, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 37, row: 5, number: 5, status: SeatStatus.DEACTIVATED,  isAvailable: false, comment: 'Under maintenance' },
    { id: 38, row: 5, number: 6, status: SeatStatus.DEACTIVATED,  isAvailable: false, comment: 'Under maintenance' },
    { id: 39, row: 5, number: 7, status: SeatStatus.ACTIVE,       isAvailable: true  },
    { id: 40, row: 5, number: 8, status: SeatStatus.ACTIVE,       isAvailable: true  },
  ],
  totalElements: 40,
  totalPages: 1,
  first: true,
  last: true,
  numberOfElements: 40,
  size: 100,
  number: 0,
  empty: false,
  sort: { sorted: false, unsorted: true, empty: true },
  pageable: {
    pageNumber: 0,
    pageSize: 100,
    offset: 0,
    paged: true,
    unpaged: false,
    sort: { sorted: false, unsorted: true, empty: true },
  },
};
