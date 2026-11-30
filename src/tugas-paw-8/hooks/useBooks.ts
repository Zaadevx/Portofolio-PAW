import { useState, useEffect } from 'react';
import { Book } from '../types';
import { fetchBooks } from '../services/bookApi';

export function useBooks(search: string, topic: string, page: number) {
  const [books, setBooks] = useState<Book[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrev, setHasPrev] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchBooks({ search, topic, page, signal: controller.signal })
      .then((data) => {
        setBooks(data.results);
        setTotalCount(data.count);
        setHasNext(Boolean(data.next));
        setHasPrev(Boolean(data.previous));
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Terjadi kesalahan saat mengambil data buku.');
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [search, topic, page]);

  return { books, totalCount, hasNext, hasPrev, loading, error };
}