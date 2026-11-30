interface FooterProps {
  studentName: string;
  studentNim: string;
}

export function Footer({ studentName, studentNim }: FooterProps) {
  return (
    <footer className="app-footer">
      <p>
        &copy; 2026 {studentName} ({studentNim}) &bull; Praktikum Pengembangan Aplikasi Web &mdash; Pertemuan 7
      </p>
    </footer>
  );
}