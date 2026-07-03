import { Link } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { Poster } from '../components/Poster';
import { getShow, shows } from '../data/shows';
import { nextUnwatchedEpisode, totalEpisodes, useStore, watchedCount } from '../state/store';
import { friends, activity } from '../data/friends';
import { ProgressBar } from '../components/ProgressBar';

const NOW = new Date('2026-07-03T22:00:00Z').getTime();

function timeAgo(iso: string): string {
  const diffMs = NOW - new Date(iso).getTime();
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  if (hours < 1) return 'just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function UpNext() {
  const { state, toggleEpisode } = useStore();

  const upNextItems = state.following
    .map((showId) => {
      const show = getShow(showId);
      const episode = show ? nextUnwatchedEpisode(state, showId) : undefined;
      return show && episode ? { show, episode } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <div>
      <TopBar title="Up Next" subtitle={`${upNextItems.length} shows waiting for you`} />

      <section className="px-4 pt-4">
        {upNextItems.length === 0 && (
          <p className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
            You're all caught up! Head to Discover to follow more shows.
          </p>
        )}
        <div className="flex flex-col gap-3">
          {upNextItems.map(({ show, episode }) => {
            const total = totalEpisodes(show.id);
            const watched = watchedCount(state, show.id);
            return (
              <div key={show.id} className="flex gap-3 rounded-xl border border-border bg-surface p-3">
                <Link to={`/show/${show.id}`}>
                  <Poster show={show} size="sm" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link to={`/show/${show.id}`} className="block truncate font-semibold text-text">
                    {show.title}
                  </Link>
                  <p className="mt-0.5 truncate text-sm text-muted">
                    S{episode.season}E{episode.number} · {episode.title}
                  </p>
                  <ProgressBar value={(watched / total) * 100} className="mt-2" />
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[11px] text-muted">
                      {watched}/{total} episodes watched
                    </span>
                    <button
                      onClick={() => toggleEpisode(show.id, episode.id)}
                      className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white active:opacity-80"
                    >
                      Mark watched
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-6 px-4">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">Friend activity</h2>
        <div className="flex flex-col gap-2">
          {activity.map((item) => {
            const friend = friends.find((f) => f.id === item.friendId);
            const show = shows.find((s) => s.id === item.showId);
            if (!friend || !show) return null;
            return (
              <div key={item.id} className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ background: friend.avatarColor }}
                >
                  {friend.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-text">
                    <span className="font-semibold">{friend.name}</span>{' '}
                    <span className="text-muted">
                      {item.action === 'watched' && 'watched'}
                      {item.action === 'rated' && `rated ${item.rating}/10`}
                      {item.action === 'started' && 'started watching'}
                    </span>{' '}
                    <Link to={`/show/${show.id}`} className="font-medium text-accent">
                      {show.title}
                    </Link>
                  </p>
                  <p className="truncate text-xs text-muted">{item.episodeLabel}</p>
                </div>
                <span className="shrink-0 text-[11px] text-muted">{timeAgo(item.timestamp)}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
