export interface Author {
  name: string;
  birth_year: number | null;
  death_year: number | null;
}

export interface Book {
  id: number;
  title: string;
  authors: Author[];
  subjects: string[];
  languages: string[];
  download_count: number;
  formats: Record<string, string>;
}

export interface GutendexResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Book[];
}

export interface ReadingNote {
  id: number;
  bookTitle: string;
  authorName: string;
  category: 'Fiksi' | 'Sains' | 'Sejarah' | 'Filsafat';
  rating: number;
  note: string;
  createdAt: string;
}