import { NavLink } from 'react-router-dom';
import { useBookContext } from '../context/BookContext';

export function Navbar() {
  const { favorites, notes } = useBookContext();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand-area">
          <a href="../index.html" className="back-portfolio">
            &larr; Kembali ke Portofolio Utama
          </a>
          <span className="brand-title">PustakaDigital &mdash; Katalog &amp; Catatan</span>
        </div>

        <nav className="nav-links" aria-label="Navigasi Aplikasi">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Katalog Buku
          </NavLink>
          <NavLink
            to="/favorit"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Daftar Bacaan
            <span className="badge-count">{favorites.length + notes.length}</span>
          </NavLink>
          <NavLink
            to="/tambah-catatan"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            + Tambah Catatan
          </NavLink>
        </nav>
      </div>
    </header>
  );
}