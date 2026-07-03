import { useMemo, useState } from 'react';
import { TopBar } from '../components/TopBar';
import { shows } from '../data/shows';
import { ShowCard } from '../components/ShowCard';

const GENRES = ['All', ...Array.from(new Set(shows.flatMap((s) => s.genres))).sort()];

export function Discover() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');

  const filtered = useMemo(() => {
    return shows.filter((show) => {
      const matchesQuery = show.title.toLowerCase().includes(query.trim().toLowerCase());
      const matchesGenre = genre === 'All' || show.genres.includes(genre);
      return matchesQuery && matchesGenre;
    });
  }, [query, genre]);

  const trending = [...shows].sort((a, b) => b.rating - a.rating).slice(0, 6);

  return (
    <div>
      <TopBar title="Discover" subtitle="Find your next obsession" />

      <div className="px-4 pt-4">
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="M20 20 15.8 15.8" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shows..."
            className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-3 text-sm text-text placeholder:text-muted focus:border-accent focus:outline-none"
          />
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {GENRES.map((g) => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                genre === g
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-surface text-muted'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {query === '' && genre === 'All' && (
        <section className="mt-5 px-4">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">Trending now</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {trending.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-5 px-4 pb-4">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">
          {query || genre !== 'All' ? `Results (${filtered.length})` : 'All shows'}
        </h2>
        <div className="grid grid-cols-3 gap-x-3 gap-y-5">
          {filtered.map((show) => (
            <ShowCard key={show.id} show={show} />
          ))}
        </div>
        {filtered.length === 0 && <p className="text-sm text-muted">No shows match your search.</p>}
      </section>
    </div>
  );
}
