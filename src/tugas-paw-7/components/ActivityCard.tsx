import { useState } from 'react';
import { ActivityItem } from '../types';

interface ActivityCardProps {
  activity: ActivityItem;
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
}

export function ActivityCard({
  activity,
  onToggleComplete,
  onDelete,
}: ActivityCardProps) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <article
      className={`activity-card ${activity.completed ? 'completed' : ''}`}
    >
      <div className="activity-top">
        <div>
          <span className="badge-category">{activity.category}</span>
          <h3 className="activity-title">{activity.title}</h3>
          <p className="activity-meta">
            Penyelenggara: <strong>{activity.organizer}</strong> &bull; Tanggal:{' '}
            {activity.date}
          </p>
        </div>

        <div className="activity-actions">
          <button
            type="button"
            className="btn-sm btn-detail"
            onClick={() => setShowDetail((prev) => !prev)}
          >
            {showDetail ? 'Sembunyikan Detail' : 'Lihat Detail'}
          </button>
          <button
            type="button"
            className="btn-sm btn-toggle"
            onClick={() => onToggleComplete(activity.id)}
          >
            {activity.completed ? 'Batal Selesai' : 'Tandai Selesai'}
          </button>
          <button
            type="button"
            className="btn-sm btn-delete"
            onClick={() => onDelete(activity.id)}
          >
            Hapus
          </button>
        </div>
      </div>

      {showDetail && (
        <div className="activity-desc">
          <strong>Catatan Kegiatan:</strong> {activity.description}
        </div>
      )}
    </article>
  );
}