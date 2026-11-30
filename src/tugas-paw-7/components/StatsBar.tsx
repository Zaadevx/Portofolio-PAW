interface StatsBarProps {
  total: number;
  activeCount: number;
  completedCount: number;
}

export function StatsBar({ total, activeCount, completedCount }: StatsBarProps) {
  return (
    <section className="stats-grid" aria-label="Ringkasan Kegiatan">
      <div className="stat-card">
        <div className="stat-label">Total Kegiatan</div>
        <div className="stat-value">{total}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Sedang Berjalan</div>
        <div className="stat-value warning">{activeCount}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Selesai Terlaksana</div>
        <div className="stat-value success">{completedCount}</div>
      </div>
    </section>
  );
}