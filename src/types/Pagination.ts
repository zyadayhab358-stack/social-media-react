
export interface Pagination {
  currentPage: number;
  totalPages: number;
  limit: number;
  totalItems: number;
  nextPage: number | null;
  prevPage: number | null;
}


export interface Pagination {
  currentPage: number;
  limit: number;
  total: number;
  numberOfPages: number;
}
