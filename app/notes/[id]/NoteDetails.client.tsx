'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { noteOptions } from '@/lib/api/queries';
import css from './NoteDetails.module.css';

export default function NoteDetailsClient() {
  const { id } = useParams<{ id: string }>();
  const { data: note, isLoading, error } = useQuery(noteOptions(id));

  if (isLoading) return <p>Loading, please wait...</p>;
  if (error || !note) return <p>Something went wrong.</p>;

  return (
    <main className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2>{note.title}</h2>
          </div>
          <p className={css.tag}>{note.tag}</p>
          <p className={css.content}>{note.content}</p>
          <p className={css.date}>
            Created:{' '}
            {new Date(note.createdAt).toLocaleDateString('en-GB', {
              timeZone: 'UTC',
            })}
          </p>
        </div>
      </div>
    </main>
  );
}
