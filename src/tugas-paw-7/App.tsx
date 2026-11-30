import { useState, useEffect } from 'react';
import { ActivityItem, CategoryType } from './types';
import { Header } from './components/Header';
import { StatsBar } from './components/StatsBar';
import { ActivityForm } from './components/ActivityForm';
import { FilterBar } from './components/FilterBar';
import { ActivityCard } from './components/ActivityCard';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'paw_pertemuan7_activities';

const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 1,
    title: 'Latihan Rutin UKM Sepak Bola & Futsal',
    category: 'Organisasi',
    organizer: 'UKM Olahraga UIN Bandung',
    date: '2026-12-02',
    description: 'Sesi latihan fisik dan taktik tim persiapan turnamen antar fakultas.',
    completed: false,
  },
  {
    id: 2,
    title: 'Panitia Divisi Kreatif & Acara',
    category: 'Kepanitiaan',
    organizer: 'Himpunan Mahasiswa Teknik Informatika',
    date: '2026-11-28',
    description: 'Mengelola pos kreatif dan alur brainstorming peserta selama kegiatan berlangsung.',
    completed: true,
  },
  {
    id: 3,
    title: 'Praktikum Pengembangan Aplikasi Web (React)',
    category: 'Akademik',
    organizer: 'Laboratorium Informatika FST',
    date: '2026-11-30',
    description: 'Membangun aplikasi web modular berbasis komponen React, Props, State, dan TypeScript.',
    completed: true,
  },
];

export function App() {
  const [activities, setActivities] = useState<ActivityItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | CategoryType>('Semua');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
  }, [activities]);

  const handleAddActivity = (newActivity: Omit<ActivityItem, 'id' | 'completed'>) => {
    const item: ActivityItem = {
      ...newActivity,
      id: Date.now(),
      completed: false,
    };
    setActivities((prev) => [item, ...prev]);
  };

  const handleToggleComplete = (id: number) => {
    setActivities((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDeleteActivity = (id: number) => {
    setActivities((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredActivities = activities.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const completedCount = activities.filter((item) => item.completed).length;
  const activeCount = activities.length - completedCount;

  return (
    <div>
      <Header
        studentName="Muhammad Zadit Taqwa Indana Zulva"
        studentNim="1247050034"
      />

      <main className="main-container">
        <StatsBar
          total={activities.length}
          activeCount={activeCount}
          completedCount={completedCount}
        />

        <ActivityForm onAddActivity={handleAddActivity} />

        <section className="panel-card">
          <h2>Daftar Kegiatan &amp; UKM ({filteredActivities.length})</h2>

          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {filteredActivities.length === 0 ? (
            <div className="empty-state">
              Tidak ada kegiatan yang sesuai dengan filter atau kata kunci pencarian.
            </div>
          ) : (
            <div className="activity-list">
              {filteredActivities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onToggleComplete={handleToggleComplete}
                  onDelete={handleDeleteActivity}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer
        studentName="Muhammad Zadit Taqwa Indana Zulva"
        studentNim="1247050034"
      />
    </div>
  );
}