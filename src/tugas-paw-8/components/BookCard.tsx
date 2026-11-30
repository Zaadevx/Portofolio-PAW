import { Link } from 'react-router-dom';
import { Book } from '../types';
import { useBookContext } from '../context/BookContext';

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  const { toggleFavorite, isFavorite } = useBookContext();
  const saved = isFavorite(book.id);

  const coverUrl =
    book.formats['image/jpeg'] ||
    'https://placehold.co/200x280/e2e8f0/475569?text=No+Cover';
  const authorName =
    book.authors.length > 0 ? book.authors[0].name : 'Penulis Tidak Diketahui';

  return (
    <article className="book-card">
      <div>
        <div className="book-cover-wrap">
          <img src={coverUrl} alt={book.title} className="book-cover" loading="lazy" />
        </div>
        <h3 className="book-title" title={book.title}>
          {book.title}
        </h3>
        <p className="book-author">{authorName}</p>
        <p className="book-meta">
          Unduhan: <strong>{book.download_count.toLocaleString('id-ID')}</strong> &bull; Bahasa:{' '}
          {book.languages.join(', ').toUpperCase()}
        </p>
      </div>

      <div className="card-actions">
        <Link to={`/buku/${book.id}`} className="btn btn-primary">
          Detail Buku
        </Link>
        <button
          type="button"
          className={`btn ${saved ? 'btn-fav-active' : 'btn-outline'}`}
          onClick={() => toggleFavorite(book)}
          title={saved ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
        >
          {saved ? '★ Tersimpan' : '☆ Favorit'}
        </button>
      </div>
    </article>
  );
}