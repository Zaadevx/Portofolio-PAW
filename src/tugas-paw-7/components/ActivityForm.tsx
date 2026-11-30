import { useState, FormEvent } from 'react';
import { ActivityItem, CategoryType } from '../types';

interface ActivityFormProps {
  onAddActivity: (activity: Omit<ActivityItem, 'id' | 'completed'>) => void;
}

export function ActivityForm({ onAddActivity }: ActivityFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('Organisasi');
  const [organizer, setOrganizer] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !organizer.trim() || !date) return;

    onAddActivity({
      title: title.trim(),
      category,
      organizer: organizer.trim(),
      date,
      description:
        description.trim() ||
        'Tidak ada catatan deskripsi tambahan untuk kegiatan ini.',
    });

    setTitle('');
    setOrganizer('');
    setDate('');
    setDescription('');
  };

  return (
    <section className="panel-card">
      <h2>Tambah Kegiatan Baru</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="activity-title">Nama Kegiatan</label>
            <input
              id="activity-title"
              type="text"
              placeholder="Contoh: Musyawarah Besar HMIF"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="activity-category">Kategori</label>
            <select
              id="activity-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryType)}
            >
              <option value="Organisasi">Organisasi</option>
              <option value="Kepanitiaan">Kepanitiaan</option>
              <option value="Akademik">Akademik</option>
              <option value="Kompetisi">Kompetisi</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="activity-organizer">Penyelenggara / UKM</label>
            <input
              id="activity-organizer"
              type="text"
              placeholder="Contoh: HMIF UIN Bandung"
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="activity-date">Tanggal Pelaksanaan</label>
            <input
              id="activity-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group full-width">
            <label htmlFor="activity-desc">Deskripsi / Peran</label>
            <textarea
              id="activity-desc"
              rows={2}
              placeholder="Tuliskan peran atau ringkasan singkat kegiatan..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary">
          + Simpan Kegiatan
        </button>
      </form>
    </section>
  );
}