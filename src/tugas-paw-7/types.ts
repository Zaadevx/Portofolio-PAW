export type CategoryType = 'Organisasi' | 'Kepanitiaan' | 'Akademik' | 'Kompetisi';

export interface ActivityItem {
  id: number;
  title: string;
  category: CategoryType;
  organizer: string;
  date: string;
  description: string;
  completed: boolean;
}