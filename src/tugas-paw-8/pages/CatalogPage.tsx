import { useMemo, useState, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useBooks } from '../hooks/useBooks';
import { BookCard } from '../components/BookCard';
import { StateFeedback } from '../components/StateFeedback';

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryParam = searchParams.get('q') || '';
  const topicParam = searchParams.get('topic') || 'all';
  const sortParam = searchParams.get('sort') || 'popular';
  const pageParam = Math.max(1, Number(searchParams.get('page')) || 1);

  const [searchInput, setSearchInput] = useState(queryParam);

  const { books, totalCount, hasNext, hasPrev, loading, error } = useBooks(
    queryParam,
    topicParam,
    pageParam
  );

  const updateParams = (updates: Record<string, string>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, val]) => {
      if (!val || val === 'all' || (key === 'page' && val === '1')) {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    });
    setSearchParams(next);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateParams({ q: searchInput.trim(), page: '1' });
  };

  const sortedBooks = useMemo(() => {
    const copy = [...books];
    if (sortParam === 'title-asc') {
      copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortParam === 'title-desc') {
      copy.sort((a, b) => b.title.localeCompare(a.title));
    }
    return copy;
  }, [books, sortParam]);

  return (
    <div>
      <section className="panel">
        <div className="page-header">
          <h1>Katalog Buku Digital (Gutendex API)</h1>
          <p>
            Jelajahi koleksi buku literatur publik, filter berdasarkan topik, dan simpan ke daftar bacaan.
            {totalCount > 0 && ` Total tersedia: ${totalCount.toLocaleString('id-ID')} buku.`}
          </p>
        </div>

        <form className="toolbar" onSubmit={handleSearchSubmit}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              className="input-control"
              placeholder="Cari judul buku atau nama penulis..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" style={{ flex: 'none' }}>
              Cari
            </button>
          </div>

          <select
            className="select-control"
            aria-label="Filter Topik"
            value={topicParam}
            onChange={(e) => updateParams({ topic: e.target.value, page: '1' })}
          >
            <option value="all">Semua Topik</option>
            <option value="fiction">Fiksi &amp; Sastra</option>
            <option value="science">Sains &amp; Teknologi</option>
            <option value="history">Sejarah</option>
            <option value="philosophy">Filsafat</option>
          </select>

          <select
            className="select-control"
            aria-label="Urutkan Buku"
            value={sortParam}
            onChange={(e) => updateParams({ sort: e.target.value })}
          >
            <option value="popular">Urutkan: Terpopuler</option>
            <option value="title-asc">Judul: A &rarr; Z</option>
            <option value="title-desc">Judul: Z &rarr; A</option>
          </select>
        </form>

        {loading ? (
          <StateFeedback
            type="loading"
            message="Sedang mengambil daftar buku dari server Gutendex..."
          />
        ) : error ? (
          <StateFeedback type="error" message={error} />
        ) : sortedBooks.length === 0 ? (
          <StateFeedback
            type="empty"
            message="Tidak ada buku yang cocok dengan kata kunci atau topik tersebut."
          />
        ) : (
          <>
            <div className="books-grid">
              {sortedBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>

            <div className="pagination">
              <button
                type="button"
                className="btn btn-outline"
                disabled={!hasPrev}
                onClick={() => updateParams({ page: String(pageParam - 1) })}
              >
                &larr; Sebelumnya
              </button>
              <span>
                Halaman <strong>{pageParam}</strong>
              </span>
              <button
                type="button"
                className="btn btn-outline"
                disabled={!hasNext}
                onClick={() => updateParams({ page: String(pageParam + 1) })}
              >
                Berikutnya &rarr;
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}