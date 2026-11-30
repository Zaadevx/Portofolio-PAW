import { CategoryType } from '../types';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: 'Semua' | CategoryType;
  onCategoryChange: (category: 'Semua' | CategoryType) => void;
}

const CATEGORIES: Array<'Semua' | CategoryType> = [
  'Semua',
  'Organisasi',
  'Kepanitiaan',
  'Akademik',
  'Kompetisi',
];

export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Cari nama kegiatan atau penyelenggara..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <div className="filter-pills">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`pill-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}