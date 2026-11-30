import { Book, GutendexResponse } from '../types';

const BASE_URL = 'https://gutendex.com/books';

export async function fetchBooks(params: {
  search?: string;
  topic?: string;
  page?: number;
  signal?: AbortSignal;
}): Promise<GutendexResponse> {
  const url = new URL(BASE_URL);
  if (params.search && params.search.trim()) {
    url.searchParams.set('search', params.search.trim());
  }
  if (params.topic && params.topic !== 'all') {
    url.searchParams.set('topic', params.topic);
  }
  if (params.page && params.page > 1) {
    url.searchParams.set('page', String(params.page));
  }

  const response = await fetch(url.toString(), { signal: params.signal });
  if (!response.ok) {
    throw new Error(`Gagal memuat katalog buku (HTTP ${response.status})`);
  }
  return response.json();
}

export async function fetchBookById(
  id: string,
  signal?: AbortSignal
): Promise<Book> {
  const response = await fetch(`${BASE_URL}/${id}`, { signal });
  if (!response.ok) {
    throw new Error('Detail buku tidak ditemukan atau server sedang sibuk.');
  }
  return response.json();
}