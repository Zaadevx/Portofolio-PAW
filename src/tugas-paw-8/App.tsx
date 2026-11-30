import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BookProvider } from './context/BookContext';
import { MainLayout } from './components/MainLayout';
import { CatalogPage } from './pages/CatalogPage';
import { BookDetailPage } from './pages/BookDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { AddNotePage } from './pages/AddNotePage';

export function App() {
  return (
    <BookProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<CatalogPage />} />
            <Route path="buku/:id" element={<BookDetailPage />} />
            <Route path="favorit" element={<FavoritesPage />} />
            <Route path="tambah-catatan" element={<AddNotePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </BookProvider>
  );
}