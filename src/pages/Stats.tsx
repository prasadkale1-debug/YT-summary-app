import { TopBar } from '../components/TopBar';
import { shows } from '../data/shows';
import { completedShowsCount, totalWatchedEpisodes, totalWatchedMinutes, useStore, watchedCount } from '../state/store';
import { Poster } from '../components/Poster';
import { Link } from 'react-router-dom';

function formatDuration(minutes: number): string {
  const days = Math.floor(minutes / (60 * 24));
  const hours = Math.floor((minutes % (60 * 24)) / 60);
  if (days > 0) return `${days}d ${hours}h`;
  return `${hours}h`;
}

export function Stats() {
  const { state } = useStore();
  const episodes = totalWatchedEpisodes(state);
  const minutes = totalWatchedMinutes(state);
  const completed = completedShowsCount(state);

  const genreCounts = new Map<string, number>();
  for (const show of shows) {
    const w = watchedCount(state, show.id);
    if (w === 0) continue;
    for (const genre of show.genres) {
      genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + w);
    }
  }
  const topGenres = Array.from(genreCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const maxGenre = topGenres[0]?.[1] ?? 1;

  const mostWatched = [...shows]
    .filter((s) => watchedCount(state, s.id) > 0)
    .sort((a, b) => watchedCount(state, b.id) - watchedCount(state, a.id))
    .slice(0, 6);

  return (
    <div>
      <TopBar title="Stats" subtitle="Your watching habits, quantified" />

      <section className="grid grid-cols-2 gap-3 px-4 pt-4">
        <StatTile label="Episodes watched" value={episodes.toString()} />
        <StatTile label="Time watched" value={formatDuration(minutes)} />
        <StatTile label="Shows completed" value={completed.toString()} />
        <StatTile label="Shows followed" value={state.following.length.toString()} />
      </section>

      {topGenres.length > 0 && (
        <section className="mt-6 px-4">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">Top genres</h2>
          <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-surface p-4">
            {topGenres.map(([genre, count]) => (
              <div key={genre}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-text">{genre}</span>
                  <span className="text-muted">{count} eps</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                    style={{ width: `${(count / maxGenre) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {mostWatched.length > 0 && (
        <section className="mt-6 px-4 pb-4">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">Most watched</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {mostWatched.map((show) => (
              <Link key={show.id} to={`/show/${show.id}`} className="w-24 shrink-0">
                <Poster show={show} size="md" />
                <p className="mt-2 truncate text-sm font-medium text-text">{show.title}</p>
                <p className="text-[11px] text-muted">{watchedCount(state, show.id)} eps</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <p className="text-2xl font-bold text-text">{value}</p>
      <p className="mt-1 text-xs text-muted">{label}</p>
    </div>
  );
}
