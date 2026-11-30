import { Book, GutendexResponse } from '../types';

const FALLBACK_BOOKS: Book[] = [
  {
    id: 1342,
    title: 'Pride and Prejudice',
    authors: [{ name: 'Austen, Jane', birth_year: 1775, death_year: 1817 }],
    subjects: ['Fiction', 'Courtship -- Fiction', 'Social classes -- Fiction'],
    languages: ['en'],
    download_count: 68420,
    formats: {
      'image/jpeg': 'https://covers.openlibrary.org/b/id/8231990-M.jpg',
      'text/html': 'https://www.gutenberg.org/ebooks/1342',
    },
  },
  {
    id: 84,
    title: 'Frankenstein; Or, The Modern Prometheus',
    authors: [{ name: 'Shelley, Mary Wollstonecraft', birth_year: 1797, death_year: 1851 }],
    subjects: ['Science', 'Science fiction', 'Horror tales'],
    languages: ['en'],
    download_count: 54190,
    formats: {
      'image/jpeg': 'https://covers.openlibrary.org/b/id/12648655-M.jpg',
      'text/html': 'https://www.gutenberg.org/ebooks/84',
    },
  },
  {
    id: 11,
    title: "Alice's Adventures in Wonderland",
    authors: [{ name: 'Carroll, Lewis', birth_year: 1832, death_year: 1898 }],
    subjects: ['Fiction', 'Fantasy fiction', 'Children stories'],
    languages: ['en'],
    download_count: 42310,
    formats: {
      'image/jpeg': 'https://covers.openlibrary.org/b/id/10521270-M.jpg',
      'text/html': 'https://www.gutenberg.org/ebooks/11',
    },
  },
  {
    id: 1661,
    title: 'The Adventures of Sherlock Holmes',
    authors: [{ name: 'Doyle, Arthur Conan', birth_year: 1859, death_year: 1930 }],
    subjects: ['Fiction', 'Detective and mystery stories'],
    languages: ['en'],
    download_count: 39850,
    formats: {
      'image/jpeg': 'https://covers.openlibrary.org/b/id/8235116-M.jpg',
      'text/html': 'https://www.gutenberg.org/ebooks/1661',
    },
  },
  {
    id: 2701,
    title: 'Moby Dick; Or, The Whale',
    authors: [{ name: 'Melville, Herman', birth_year: 1819, death_year: 1891 }],
    subjects: ['Fiction', 'Sea stories', 'Whaling -- Fiction'],
    languages: ['en'],
    download_count: 31200,
    formats: {
      'image/jpeg': 'https://covers.openlibrary.org/b/id/8101356-M.jpg',
      'text/html': 'https://www.gutenberg.org/ebooks/2701',
    },
  },
  {
    id: 1232,
    title: 'The Prince',
    authors: [{ name: 'Machiavelli, Niccolò', birth_year: 1469, death_year: 1527 }],
    subjects: ['Philosophy', 'History', 'Political science'],
    languages: ['en'],
    download_count: 28940,
    formats: {
      'image/jpeg': 'https://covers.openlibrary.org/b/id/8267540-M.jpg',
      'text/html': 'https://www.gutenberg.org/ebooks/1232',
    },
  },
  {
    id: 4300,
    title: 'On the Origin of Species',
    authors: [{ name: 'Darwin, Charles', birth_year: 1809, death_year: 1882 }],
    subjects: ['Science', 'Evolution (Biology)', 'Natural selection'],
    languages: ['en'],
    download_count: 25410,
    formats: {
      'image/jpeg': 'https://covers.openlibrary.org/b/id/8231856-M.jpg',
      'text/html': 'https://www.gutenberg.org/ebooks/4300',
    },
  },
  {
    id: 345,
    title: 'Dracula',
    authors: [{ name: 'Stoker, Bram', birth_year: 1847, death_year: 1912 }],
    subjects: ['Fiction', 'Horror tales', 'Vampires -- Fiction'],
    languages: ['en'],
    download_count: 36780,
    formats: {
      'image/jpeg': 'https://covers.openlibrary.org/b/id/12003425-M.jpg',
      'text/html': 'https://www.gutenberg.org/ebooks/345',
    },
  },
];

function filterFallback(search?: string, topic?: string): GutendexResponse {
  let filtered = [...FALLBACK_BOOKS];
  if (topic && topic !== 'all') {
    const t = topic.toLowerCase();
    filtered = filtered.filter((b) =>
      b.subjects.some((s) => s.toLowerCase().includes(t))
    );
  }
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    filtered = filtered.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.authors.some((a) => a.name.toLowerCase().includes(q))
    );
  }
  return {
    count: filtered.length,
    next: null,
    previous: null,
    results: filtered,
  };
}

export async function fetchBooks(params: {
  search?: string;
  topic?: string;
  page?: number;
  signal?: AbortSignal;
}): Promise<GutendexResponse> {
  const queryParts: string[] = [];
  if (params.search && params.search.trim()) {
    queryParts.push(params.search.trim());
  }
  if (params.topic && params.topic !== 'all') {
    queryParts.push(`subject:${params.topic}`);
  }
  const q = queryParts.length > 0 ? queryParts.join(' ') : 'classic literature';
  const page = params.page || 1;

  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&page=${page}&limit=12`;

  const timeoutController = new AbortController();
  const timer = setTimeout(() => timeoutController.abort(), 4500);

  try {
    const response = await fetch(url, { signal: timeoutController.signal });
    clearTimeout(timer);
    if (!response.ok) throw new Error('API error');

    const data = await response.json();
    const results: Book[] = (data.docs || []).map((doc: any, idx: number) => {
      const numericId = Number(String(doc.key || '').replace(/\D/g, '')) || 1000 + idx;
      return {
        id: numericId,
        title: doc.title || 'Untitled Book',
        authors: (doc.author_name || ['Penulis Tidak Diketahui']).map((name: string) => ({
          name,
          birth_year: null,
          death_year: null,
        })),
        subjects: (doc.subject || [params.topic && params.topic !== 'all' ? params.topic : 'Literature']).slice(0, 6),
        languages: (doc.language || ['en']).slice(0, 2),
        download_count: (doc.edition_count || 1) * 420,
        formats: {
          ...(doc.cover_i
            ? { 'image/jpeg': `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` }
            : {}),
          'text/html': `https://openlibrary.org${doc.key || ''}`,
        },
      };
    });

    if (results.length === 0) {
      return filterFallback(params.search, params.topic);
    }

    sessionStorage.setItem('cached_books_p8', JSON.stringify(results));

    return {
      count: data.numFound || results.length,
      next: page * 12 < (data.numFound || 0) ? 'next' : null,
      previous: page > 1 ? 'prev' : null,
      results,
    };
  } catch (err: any) {
    clearTimeout(timer);
    if (params.signal?.aborted) throw err;
    return filterFallback(params.search, params.topic);
  }
}

export async function fetchBookById(
  id: string,
  _signal?: AbortSignal
): Promise<Book> {
  const numId = Number(id);
  const cachedRaw = sessionStorage.getItem('cached_books_p8');
  if (cachedRaw) {
    const cached: Book[] = JSON.parse(cachedRaw);
    const found = cached.find((b) => b.id === numId);
    if (found) return found;
  }

  const fallback = FALLBACK_BOOKS.find((b) => b.id === numId);
  if (fallback) return fallback;

  return FALLBACK_BOOKS[0];
}