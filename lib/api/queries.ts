import { queryOptions } from '@tanstack/react-query';
import { fetchNoteById, fetchNotes, notesQueryKey } from '@/lib/api';

export const firstPage = { search: '', page: 1 };

export function notesOptions({ search, page }: typeof firstPage) {
  return queryOptions({
    queryKey: [...notesQueryKey, search, page],
    queryFn: ({ signal }) => fetchNotes({ page, search, perPage: 12, signal }),
  });
}

export function noteOptions(id: string) {
  return queryOptions({
    queryKey: ['note', id],
    queryFn: ({ signal }) => fetchNoteById(id, signal),
  });
}
