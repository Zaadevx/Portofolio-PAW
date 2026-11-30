import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';

export function MainLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="app-footer">
        Muhammad Zadit Taqwa Indana Zulva (1247050034) &bull; Praktikum PAW Pertemuan 8 (React Router &amp; API)
      </footer>
    </div>
  );
}