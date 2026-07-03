import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Poster } from '../components/Poster';
import { ProgressBar } from '../components/ProgressBar';
import { getShow } from '../data/shows';
import { totalEpisodes, useStore, watchedCount } from '../state/store';

const TODAY = '2026-07-03';

export function ShowDetail() {
  const { showId } = useParams<{ showId: string }>();
  const show = showId ? getShow(showId) : undefined;
  const { state, toggleEpisode, markSeasonWatched, isFollowing, toggleFollow, isWatched, rateShow } = useStore();
  const [activeSeason, setActiveSeason] = useState(1);

  if (!show) {
    return (
      <div className="p-4">
        <p className="text-muted">Show not found.</p>
        <Link to="/discover" className="text-accent">
          Back to Discover
        </Link>
      </div>
    );
  }

  const total = totalEpisodes(show.id);
  const watched = watchedCount(state, show.id);
  const following = isFollowing(show.id);
  const myRating = state.ratings[show.id];
  const season = show.seasons.find((s) => s.number === activeSeason) ?? show.seasons[0];
  const seasonWatchedCount = season.episodes.filter((e) => isWatched(show.id, e.id)).length;
  const seasonFullyWatched = seasonWatchedCount === season.episodes.length;

  return (
    <div>
      <div
        className="relative px-4 pb-5 pt-6"
        style={{ background: `linear-gradient(180deg, ${show.gradient[0]}33, transparent 70%)` }}
      >
        <Link to="/discover" className="mb-4 inline-flex items-center gap-1 text-sm text-muted">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M15 6 9 12l6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </Link>
        <div className="flex gap-4">
          <Poster show={show} size="md" />
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold leading-tight text-text">{show.title}</h1>
            <p className="mt-1 text-sm italic text-muted">{show.tagline}</p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-muted">
              <span className="rounded bg-surface-3 px-1.5 py-0.5">{show.network}</span>
              <span className="rounded bg-surface-3 px-1.5 py-0.5">{show.status}</span>
              <span className="flex items-center gap-1 font-semibold text-accent-2">★ {show.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => toggleFollow(show.id)}
            className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition-colors ${
              following ? 'bg-surface-3 text-text' : 'bg-accent text-white'
            }`}
          >
            {following ? '✓ Following' : '+ Follow show'}
          </button>
        </div>

        {total > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>
                {watched}/{total} episodes watched
              </span>
              <span>{Math.round((watched / total) * 100)}%</span>
            </div>
            <ProgressBar value={(watched / total) * 100} className="mt-1.5" />
          </div>
        )}
      </div>

      <section className="px-4">
        <p className="text-sm leading-relaxed text-muted">{show.summary}</p>

        <div className="mt-4 flex items-center gap-2">
          <span className="text-xs font-semibold text-muted">Your rating:</span>
          <div className="flex gap-0.5">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => rateShow(show.id, n)}
                aria-label={`Rate ${n}`}
                className="text-lg leading-none"
              >
                <span className={n <= (myRating ?? 0) ? 'text-accent-2' : 'text-white/15'}>★</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-5 px-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-1 overflow-x-auto">
            {show.seasons.map((s) => (
              <button
                key={s.number}
                onClick={() => setActiveSeason(s.number)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                  activeSeason === s.number ? 'bg-accent text-white' : 'bg-surface-3 text-muted'
                }`}
              >
                Season {s.number}
              </button>
            ))}
          </div>
          <button
            onClick={() => markSeasonWatched(show.id, activeSeason, !seasonFullyWatched)}
            className="shrink-0 text-xs font-semibold text-accent"
          >
            {seasonFullyWatched ? 'Unmark all' : 'Mark all watched'}
          </button>
        </div>

        <div className="mt-3 flex flex-col divide-y divide-border rounded-xl border border-border bg-surface">
          {season.episodes.map((ep) => {
            const aired = ep.airDate <= TODAY;
            const watchedEp = isWatched(show.id, ep.id);
            return (
              <div key={ep.id} className="flex items-center gap-3 p-3">
                <button
                  disabled={!aired}
                  onClick={() => toggleEpisode(show.id, ep.id)}
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    watchedEp
                      ? 'border-good bg-good text-white'
                      : aired
                        ? 'border-white/25 text-transparent'
                        : 'cursor-not-allowed border-white/10 text-transparent'
                  }`}
                  aria-label={watchedEp ? 'Mark unwatched' : 'Mark watched'}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-sm font-medium ${watchedEp ? 'text-muted line-through' : 'text-text'}`}>
                    {ep.number}. {ep.title}
                  </p>
                  <p className="text-xs text-muted">
                    {aired ? new Date(ep.airDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : `Airs ${new Date(ep.airDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`}
                    {' · '}
                    {ep.runtime}m
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
