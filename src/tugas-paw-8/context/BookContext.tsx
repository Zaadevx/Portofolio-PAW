import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Book, ReadingNote } from '../types';

interface BookContextValue {
  favorites: Book[];
  notes: ReadingNote[];
  toggleFavorite: (book: Book) => void;
  isFavorite: (bookId: number) => boolean;
  addNote: (note: Omit<ReadingNote, 'id' | 'createdAt'>) => void;
  deleteNote: (noteId: number) => void;
}

const BookContext = createContext<BookContextValue | undefined>(undefined);

const FAVORITES_KEY = 'paw_pertemuan8_favorites';
const NOTES_KEY = 'paw_pertemuan8_notes';

const INITIAL_NOTES: ReadingNote[] = [
  {
    id: 1,
    bookTitle: 'Clean Code & Software Architecture',
    authorName: 'Robert C. Martin',
    category: 'Sains',
    rating: 5,
    note: 'Memisahkan service API, custom hooks, dan state global membuat kode jauh lebih mudah dirawat.',
    createdAt: '2026-11-30',
  },
];

export function BookProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Book[]>(() => {
    const saved = localStorage.getItem(FAVORITES_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [notes, setNotes] = useState<ReadingNote[]>(() => {
    const saved = localStorage.getItem(NOTES_KEY);
    return saved ? JSON.parse(saved) : INITIAL_NOTES;
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  const toggleFavorite = (book: Book) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === book.id);
      if (exists) {
        return prev.filter((item) => item.id !== book.id);
      }
      return [book, ...prev];
    });
  };

  const isFavorite = (bookId: number) => {
    return favorites.some((item) => item.id === bookId);
  };

  const addNote = (newNote: Omit<ReadingNote, 'id' | 'createdAt'>) => {
    const entry: ReadingNote = {
      ...newNote,
      id: Date.now(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setNotes((prev) => [entry, ...prev]);
  };

  const deleteNote = (noteId: number) => {
    setNotes((prev) => prev.filter((item) => item.id !== noteId));
  };

  return (
    <BookContext.Provider
      value={{ favorites, notes, toggleFavorite, isFavorite, addNote, deleteNote }}
    >
      {children}
    </BookContext.Provider>
  );
}

export function useBookContext() {
  const ctx = useContext(BookContext);
  if (!ctx) {
    throw new Error('useBookContext harus digunakan di dalam BookProvider');
  }
  return ctx;
}