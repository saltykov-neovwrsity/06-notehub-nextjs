import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { firstPage, notesOptions } from '@/lib/api/queries';
import NotesClient from './Notes.client';

export const dynamic = 'force-dynamic';

export default async function Notes() {
  const queryClient = new QueryClient();
  const options = notesOptions(firstPage);
  await queryClient.prefetchQuery(options);

  const state = queryClient.getQueryState(options.queryKey);
  if (state?.error) throw new Error(state.error.message);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
