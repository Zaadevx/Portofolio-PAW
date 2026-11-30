import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookContext } from '../context/BookContext';
import { ReadingNote } from '../types';

export function AddNotePage() {
  const { addNote } = useBookContext();
  const navigate = useNavigate();

  const [bookTitle, setBookTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [category, setCategory] = useState<ReadingNote['category']>('Fiksi');
  const [rating, setRating] = useState(5);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (bookTitle.trim().length < 3) {
      nextErrors.bookTitle = 'Judul buku wajib diisi minimal 3 karakter.';
    }
    if (authorName.trim().length < 2) {
      nextErrors.authorName = 'Nama penulis wajib diisi minimal 2 karakter.';
    }
    if (note.trim().length < 15) {
      nextErrors.note = 'Catatan ringkasan minimal 15 karakter agar informatif.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    addNote({
      bookTitle: bookTitle.trim(),
      authorName: authorName.trim(),
      category,
      rating,
      note: note.trim(),
    });

    navigate('/favorit');
  };

  return (
    <section className="panel" style={{ maxWidth: '680px', margin: '0 auto' }}>
      <div className="page-header">
        <h1>Tambah Catatan Bacaan Baru</h1>
        <p>Simpan ringkasan, pelajaran penting, atau ulasan buku yang sedang Anda baca.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="bookTitle">Judul Buku *</label>
          <input
            id="bookTitle"
            type="text"
            className="input-control"
            placeholder="Contoh: Filosofi Teras"
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
          />
          {errors.bookTitle && <p className="error-text">{errors.bookTitle}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="authorName">Nama Penulis *</label>
          <input
            id="authorName"
            type="text"
            className="input-control"
            placeholder="Contoh: Henry Manampiring"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
          />
          {errors.authorName && <p className="error-text">{errors.authorName}</p>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="category">Kategori Bacaan</label>
            <select
              id="category"
              className="select-control"
              value={category}
              onChange={(e) => setCategory(e.target.value as ReadingNote['category'])}
            >
              <option value="Fiksi">Fiksi</option>
              <option value="Sains">Sains &amp; Teknologi</option>
              <option value="Sejarah">Sejarah</option>
              <option value="Filsafat">Filsafat</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="rating">Penilaian (1 - 5 Bintang)</label>
            <select
              id="rating"
              className="select-control"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              <option value={5}>5 - Sangat Direkomendasikan</option>
              <option value={4}>4 - Bagus</option>
              <option value={3}>3 - Cukup</option>
              <option value={2}>2 - Kurang</option>
              <option value={1}>1 - Tidak Direkomendasikan</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="note">Catatan / Ulasan Bacaan *</label>
          <textarea
            id="note"
            rows={4}
            className="textarea-control"
            placeholder="Tuliskan poin penting atau kesan setelah membaca buku ini (minimal 15 karakter)..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          {errors.note && <p className="error-text">{errors.note}</p>}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 'none' }}>
            Simpan Catatan
          </button>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/favorit')}>
            Batal
          </button>
        </div>
      </form>
    </section>
  );
}