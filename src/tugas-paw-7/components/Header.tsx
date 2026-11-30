interface HeaderProps {
  studentName: string;
  studentNim: string;
}

export function Header({ studentName, studentNim }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-container">
        <a href="../index.html" className="back-link">
          &larr; Kembali ke Portofolio Utama
        </a>
        <div className="header-main">
          <div>
            <h1>Dashboard Kegiatan &amp; UKM Mahasiswa</h1>
            <p className="header-subtitle">
              Aplikasi Manajemen Aktivitas Kampus Berbasis Komponen React &amp; TypeScript
            </p>
          </div>
          <div className="student-badge">
            <strong>{studentName}</strong>
            <span>NIM: {studentNim}</span>
          </div>
        </div>
      </div>
    </header>
  );
}