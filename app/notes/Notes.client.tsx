'use client';

import { useCallback, useState } from 'react';
import { useIsMutating, useQuery } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { createNoteMutationKey } from '@/lib/api';
import { firstPage, notesOptions } from '@/lib/api/queries';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import NoteList from '@/components/NoteList/NoteList';
import Pagination from '@/components/Pagination/Pagination';
import SearchBox from '@/components/SearchBox/SearchBox';
import css from './NotesPage.module.css';

export default function NotesClient() {
  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState(firstPage);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { search, page } = filters;
  const isCreating = useIsMutating({ mutationKey: createNoteMutationKey }) > 0;

  const notesQuery = useQuery({
    ...notesOptions(filters),
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[1] === search ? previous : undefined,
    throwOnError: true,
  });

  const applySearch = useDebouncedCallback((input: string) => {
    const nextSearch = input.trim();
    setFilters((current) =>
      current.search === nextSearch ? current : { search: nextSearch, page: 1 },
    );
  }, 350);

  const handleSearch = (input: string) => {
    setSearchInput(input);
    applySearch(input);
  };

  const closeForm = useCallback(() => setIsFormOpen(false), []);

  const handleNoteCreated = () => {
    applySearch.cancel();
    setSearchInput('');
    setFilters(firstPage);
    closeForm();
  };

  const notes = notesQuery.data?.notes ?? [];
  const totalPages = notesQuery.data?.totalPages ?? 0;
  const lastPage = Math.max(totalPages, 1);
  if (
    notesQuery.isSuccess &&
    !notesQuery.isPlaceholderData &&
    page > lastPage
  ) {
    setFilters({ search, page: lastPage });
  }

  return (
    <main className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchInput} onChange={handleSearch} />
        {totalPages > 1 && (
          <Pagination
            page={Math.min(page, totalPages)}
            totalPages={totalPages}
            onPageChange={(nextPage) => setFilters({ search, page: nextPage })}
          />
        )}
        <button
          className={css.button}
          type="button"
          aria-disabled={isCreating}
          onClick={() => {
            if (!isCreating) setIsFormOpen(true);
          }}
        >
          Create note +
        </button>
      </header>
      <div aria-busy={notesQuery.isFetching}>
        {notesQuery.isPending && <p role="status">Loading, please wait...</p>}
        {notesQuery.isSuccess && notes.length === 0 && (
          <p role="status">
            {search ? 'No notes match your search.' : 'No notes yet.'}
          </p>
        )}
        {notes.length > 0 && (
          <NoteList
            notes={notes}
            isPlaceholderData={notesQuery.isPlaceholderData}
          />
        )}
      </div>
      {isFormOpen && (
        <Modal title="Create note" onClose={closeForm}>
          <NoteForm onCancel={closeForm} onCreated={handleNoteCreated} />
        </Modal>
      )}
    </main>
  );
}
