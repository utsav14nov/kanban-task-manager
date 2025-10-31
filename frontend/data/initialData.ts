
import { Board } from '../types';
import { apiGet } from '../config/api';

export async function fetchInitialBoards(): Promise<Board[]> {
  try {
    const data = await apiGet<any[]>('/api/boards');
    // Map backend FullBoard[] -> Board[] shape used by the UI
    const boards: Board[] = (data as any[]).map((b: any) => ({
      name: b.name,
      columns: (b.columns ?? []).map((c: any) => ({
        name: c.name,
        tasks: (c.tasks ?? []).map((t: any) => ({
          id: t.id,
          title: t.title,
          description: t.description ?? '',
          status: t.status,
          assignee: t.assignee ?? undefined,
          startDate: t.startDate ?? undefined,
          endDate: t.endDate ?? undefined,
        })),
      })),
    }));
    return boards;
  } catch (_err) {
    // Fallback to empty dataset if API is unavailable
    return [];
  }
}