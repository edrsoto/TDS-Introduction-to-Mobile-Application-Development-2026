export type TaskType = 'trabajo' | 'casa' | 'negocios';

export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  completed: boolean;
  createdAt: number;
}

export interface TaskTypeMeta {
  value: TaskType;
  label: string;
  icon: string;
  color: 'primary' | 'success' | 'tertiary';
}

export const TASK_TYPE_OPTIONS: readonly TaskTypeMeta[] = [
  {
    value: 'trabajo',
    label: 'Trabajo',
    icon: 'briefcase-outline',
    color: 'primary',
  },
  {
    value: 'casa',
    label: 'Casa',
    icon: 'home-outline',
    color: 'success',
  },
  {
    value: 'negocios',
    label: 'Negocios',
    icon: 'trending-up-outline',
    color: 'tertiary',
  },
];

export const TASK_TYPE_MAP: Record<TaskType, TaskTypeMeta> = {
  trabajo: TASK_TYPE_OPTIONS[0],
  casa: TASK_TYPE_OPTIONS[1],
  negocios: TASK_TYPE_OPTIONS[2],
};
