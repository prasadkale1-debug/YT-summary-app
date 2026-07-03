import { Link } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { Poster } from '../components/Poster';
import { shows } from '../data/shows';
import { useStore } from '../state/store';

const TODAY = '2026-07-03';

interface CalendarEntry {
  showId: string;
  season: number;
  number: number;
  title: string;
  airDate: string;
}

export function Calendar() {
  const { isFollowing } = useStore();

  const entries: CalendarEntry[] = shows
    .filter((s) => isFollowing(s.id))
    .flatMap((show) =>
      show.seasons.flatMap((season) =>
        season.episodes
          .filter((ep) => ep.airDate >= TODAY)
          .map((ep) => ({ showId: show.id, season: season.number, number: ep.number, title: ep.title, airDate: ep.airDate })),
      ),
    )
    .sort((a, b) => a.airDate.localeCompare(b.airDate));

  const grouped = entries.reduce<Record<string, CalendarEntry[]>>((acc, entry) => {
    (acc[entry.airDate] ??= []).push(entry);
    return acc;
  }, {});

  const dates = Object.keys(grouped).sort();

  return (
    <div>
      <TopBar title="Calendar" subtitle="Upcoming episodes from shows you follow" />

      <section className="px-4 pt-4 pb-4">
        {dates.length === 0 && (
          <p className="rounded-xl border border-border bg-surface p-4 text-sm text-muted">
            Nothing scheduled yet — follow more shows to fill your calendar.
          </p>
        )}
        <div className="flex flex-col gap-5">
          {dates.map((date) => {
            const d = new Date(`${date}T00:00:00Z`);
            const isToday = date === TODAY;
            return (
              <div key={date}>
                <h2 className="mb-2 text-sm font-bold text-muted">
                  {isToday
                    ? 'Today'
                    : d.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' })}
                </h2>
                <div className="flex flex-col gap-2">
                  {grouped[date]!.map((entry) => {
                    const show = shows.find((s) => s.id === entry.showId)!;
                    return (
                      <Link
                        key={`${entry.showId}-${entry.season}-${entry.number}`}
                        to={`/show/${entry.showId}`}
                        className="flex items-center gap-3 rounded-xl border border-border bg-surface p-2.5"
                      >
                        <Poster show={show} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-text">{show.title}</p>
                          <p className="truncate text-xs text-muted">
                            S{entry.season}E{entry.number} · {entry.title}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-info/15 px-2 py-1 text-[11px] font-semibold text-info">
                          New
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
