import { Link } from 'react-router-dom';
import { useBookContext } from '../context/BookContext';
import { BookCard } from '../components/BookCard';
import { StateFeedback } from '../components/StateFeedback';

export function FavoritesPage() {
  const { favorites, notes, deleteNote } = useBookContext();

  return (
    <div>
      <section className="panel">
        <div className="page-header">
          <h1>Buku Favorit Tersimpan ({favorites.length})</h1>
          <p>Daftar buku yang Anda tandai dari halaman katalog atau detail buku.</p>
        </div>

        {favorites.length === 0 ? (
          <StateFeedback
            type="empty"
            message="Belum ada buku favorit. Tandai buku dengan tombol '☆ Favorit' di Katalog Buku."
          />
        ) : (
          <div className="books-grid">
            {favorites.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>

      <section className="panel">
        <div
          className="page-header"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}
        >
          <div>
            <h1>Catatan &amp; Ulasan Bacaan ({notes.length})</h1>
            <p>Ringkasan pribadi yang Anda tambahkan melalui formulir catatan bacaan.</p>
          </div>
          <Link to="/tambah-catatan" className="btn btn-primary" style={{ flex: 'none' }}>
            + Tambah Catatan Baru
          </Link>
        </div>

        {notes.length === 0 ? (
          <StateFeedback
            type="empty"
            message="Belum ada catatan bacaan tersimpan."
          />
        ) : (
          <div>
            {notes.map((item) => (
              <article key={item.id} className="note-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'start' }}>
                  <div>
                    <span className="tag" style={{ marginRight: '0.5rem' }}>{item.category}</span>
                    <strong>{'★'.repeat(item.rating)}</strong>
                    <h3 style={{ marginTop: '0.4rem', fontSize: '1.05rem' }}>{item.bookTitle}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                      Penulis: {item.authorName} &bull; Ditulis pada {item.createdAt}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => deleteNote(item.id)}
                  >
                    Hapus
                  </button>
                </div>
                <p style={{ marginTop: '0.6rem' }}>{item.note}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}