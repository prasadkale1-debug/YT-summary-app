import { Link } from 'react-router-dom';
import type { Show } from '../types';
import { Poster } from './Poster';
import { ProgressBar } from './ProgressBar';
import { totalEpisodes, useStore, watchedCount } from '../state/store';

export function ShowCard({ show }: { show: Show }) {
  const { state } = useStore();
  const total = totalEpisodes(show.id);
  const watched = watchedCount(state, show.id);
  const pct = total > 0 ? (watched / total) * 100 : 0;

  return (
    <Link to={`/show/${show.id}`} className="group w-24 shrink-0">
      <div className="relative">
        <Poster show={show} size="md" className="transition-transform group-active:scale-95" />
        {show.status === 'New' && (
          <span className="absolute left-1 top-1 rounded bg-info px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
            New
          </span>
        )}
      </div>
      <p className="mt-2 truncate text-sm font-medium text-text">{show.title}</p>
      {watched > 0 && (
        <>
          <ProgressBar value={pct} className="mt-1.5" />
          <p className="mt-1 text-[11px] text-muted">
            {watched}/{total} eps
          </p>
        </>
      )}
    </Link>
  );
}
