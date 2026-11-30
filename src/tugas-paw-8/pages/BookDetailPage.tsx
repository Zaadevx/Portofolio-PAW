import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Book } from '../types';
import { fetchBookById } from '../services/bookApi';
import { useBookContext } from '../context/BookContext';
import { StateFeedback } from '../components/StateFeedback';

export function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useBookContext();

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchBookById(id, controller.signal)
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Gagal memuat detail buku.');
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <StateFeedback type="loading" message="Mengambil detail informasi buku..." />;
  }

  if (error || !book) {
    return (
      <div className="panel">
        <StateFeedback type="error" message={error || 'Buku tidak ditemukan.'} />
        <div style={{ marginTop: '1rem' }}>
          <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
            &larr; Kembali
          </button>
        </div>
      </div>
    );
  }

  const saved = isFavorite(book.id);
  const coverUrl =
    book.formats['image/jpeg'] ||
    'https://placehold.co/240x340/e2e8f0/475569?text=No+Cover';
  const readOnlineUrl =
    book.formats['text/html'] || book.formats['text/plain; charset=us-ascii'];

  return (
    <section className="panel">
      <div style={{ marginBottom: '1.25rem' }}>
        <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
          &larr; Kembali ke Katalog
        </button>
      </div>

      <div className="detail-layout">
        <img src={coverUrl} alt={book.title} className="detail-cover" />

        <div>
          <h1 style={{ fontSize: '1.6rem', color: 'var(--primary)', marginBottom: '0.4rem' }}>
            {book.title}
          </h1>
          <p style={{ color: 'var(--muted)', marginBottom: '0.85rem' }}>
            Penulis:{' '}
            <strong>
              {book.authors.length > 0
                ? book.authors.map((a) => a.name).join(', ')
                : 'Tidak diketahui'}
            </strong>
          </p>

          <p style={{ marginBottom: '0.5rem' }}>
            <strong>ID Katalog:</strong> #{book.id} &bull; <strong>Bahasa:</strong>{' '}
            {book.languages.join(', ').toUpperCase()} &bull; <strong>Total Unduhan:</strong>{' '}
            {book.download_count.toLocaleString('id-ID')}x
          </p>

          <h3 style={{ marginTop: '1rem', fontSize: '1rem' }}>Subjek / Kategori:</h3>
          <div className="tag-list">
            {book.subjects.slice(0, 8).map((subj, idx) => (
              <span key={idx} className="tag">
                {subj}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn ${saved ? 'btn-fav-active' : 'btn-primary'}`}
              style={{ flex: 'none' }}
              onClick={() => toggleFavorite(book)}
            >
              {saved ? '★ Tersimpan di Daftar Bacaan' : '☆ Simpan ke Daftar Bacaan'}
            </button>

            {readOnlineUrl && (
              <a
                href={readOnlineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Baca E-Book Online &nearr;
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}