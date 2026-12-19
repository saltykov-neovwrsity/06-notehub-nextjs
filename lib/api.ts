import axios from 'axios';
import type { NewNote, Note } from '@/types/note';

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api/',
  timeout: 12_000,
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN?.trim()}`,
  },
});

export const notesQueryKey = ['notes'] as const;
export const createNoteMutationKey = [...notesQueryKey, 'create'] as const;
export const deleteNoteMutationKey = [...notesQueryKey, 'delete'] as const;

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

interface FetchNotesParams {
  page: number;
  perPage: number;
  search: string;
  signal?: AbortSignal;
}

export async function fetchNotes({
  page,
  perPage,
  search,
  signal,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>('notes', {
    params: { page, perPage, search: search || undefined, sortBy: 'created' },
    signal,
  });
  return data;
}

export async function fetchNoteById(
  id: Note['id'],
  signal?: AbortSignal,
): Promise<Note> {
  const { data } = await api.get<Note>(`notes/${encodeURIComponent(id)}`, {
    signal,
  });
  return data;
}

export async function createNote(note: NewNote): Promise<Note> {
  const { data } = await api.post<Note>('notes', note);
  return data;
}

export async function deleteNote(id: Note['id']): Promise<Note> {
  const { data } = await api.delete<Note>(`notes/${encodeURIComponent(id)}`);
  return data;
}
