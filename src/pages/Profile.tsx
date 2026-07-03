import { TopBar } from '../components/TopBar';
import { friends } from '../data/friends';
import { totalWatchedEpisodes, useStore } from '../state/store';
import { shows } from '../data/shows';
import { Poster } from '../components/Poster';
import { Link } from 'react-router-dom';

export function Profile() {
  const { state, resetProgress } = useStore();
  const episodes = totalWatchedEpisodes(state);
  const followedShows = shows.filter((s) => state.following.includes(s.id));

  return (
    <div>
      <TopBar title="Profile" />

      <section className="flex flex-col items-center px-4 pt-2 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-2xl font-bold text-white">
          PK
        </div>
        <h2 className="mt-3 text-lg font-bold text-text">Prasad Kale</h2>
        <p className="text-sm text-muted">@prasadkale</p>

        <div className="mt-5 flex w-full divide-x divide-border rounded-xl border border-border bg-surface">
          <ProfileStat label="Episodes" value={episodes} />
          <ProfileStat label="Following" value={state.following.length} />
          <ProfileStat label="Friends" value={friends.length} />
        </div>
      </section>

      <section className="mt-6 px-4">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">My shows</h2>
        {followedShows.length === 0 ? (
          <p className="text-sm text-muted">You aren't following any shows yet.</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {followedShows.map((show) => (
              <Link key={show.id} to={`/show/${show.id}`} className="w-14 shrink-0">
                <Poster show={show} size="sm" />
                <p className="mt-1.5 truncate text-xs font-medium text-text">{show.title}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="mt-6 px-4 pb-4">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">Friends</h2>
        <div className="flex flex-col gap-2">
          {friends.map((friend) => (
            <div key={friend.id} className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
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
                <p className="truncate text-sm font-semibold text-text">{friend.name}</p>
                <p className="truncate text-xs text-muted">{friend.handle}</p>
              </div>
              <span className="shrink-0 text-xs text-muted">{friend.mutualShows} mutual</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-4">
        <button
          onClick={() => {
            if (confirm('Reset all your watch progress, ratings, and follows back to the defaults?')) {
              resetProgress();
            }
          }}
          className="w-full rounded-xl border border-border py-2.5 text-sm font-semibold text-muted"
        >
          Reset demo progress
        </button>
      </section>
    </div>
  );
}

function ProfileStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex-1 py-3 text-center">
      <p className="text-lg font-bold text-text">{value}</p>
      <p className="text-[11px] text-muted">{label}</p>
    </div>
  );
}
