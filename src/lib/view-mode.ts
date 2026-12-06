export type ViewMode = 'grid' | 'list';

export const VIEW_STORAGE_KEY = 'work-view';

export function resolveViewMode(stored: string | null): ViewMode {
  return stored === 'list' ? 'list' : 'grid';
}
