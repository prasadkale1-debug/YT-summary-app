import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { WatchState } from '../types';
import { allEpisodesSorted, getShow, shows } from '../data/shows';

const STORAGE_KEY = 'bingetime.state.v1';

const DEFAULT_FOLLOWING = [
  'ember-city',
  'north-star-academy',
  'the-quiet-hour',
  'kettle-and-vine',
  'circuit-breakers',
];

function seedWatched(): Record<string, string[]> {
  const watched: Record<string, string[]> = {};
  for (const showId of DEFAULT_FOLLOWING) {
    const show = getShow(showId);
    if (!show) continue;
    const eps = allEpisodesSorted(show).filter((e) => e.airDate <= '2026-07-03');
    // mark all but the last two aired episodes as watched, to leave "up next" items
    const watchCount = Math.max(0, eps.length - 2);
    watched[showId] = eps.slice(0, watchCount).map((e) => e.id);
  }
  return watched;
}

function defaultState(): WatchState {
  return {
    watched: seedWatched(),
    lastWatched: {
      'ember-city': '2026-07-02T21:00:00Z',
      'kettle-and-vine': '2026-06-29T19:00:00Z',
    },
    following: DEFAULT_FOLLOWING,
    ratings: { 'blacktide': 10, 'the-understudy': 9 },
  };
}

function loadState(): WatchState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      watched: parsed.watched ?? {},
      lastWatched: parsed.lastWatched ?? {},
      following: parsed.following ?? [],
      ratings: parsed.ratings ?? {},
    };
  } catch {
    return defaultState();
  }
}

interface StoreValue {
  state: WatchState;
  isWatched: (showId: string, episodeId: string) => boolean;
  toggleEpisode: (showId: string, episodeId: string) => void;
  markSeasonWatched: (showId: string, seasonNumber: number, watched: boolean) => void;
  isFollowing: (showId: string) => boolean;
  toggleFollow: (showId: string) => void;
  rateShow: (showId: string, rating: number) => void;
  resetProgress: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WatchState>(() => loadState());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const isWatched = useCallback(
    (showId: string, episodeId: string) => state.watched[showId]?.includes(episodeId) ?? false,
    [state.watched],
  );

  const toggleEpisode = useCallback((showId: string, episodeId: string) => {
    setState((prev) => {
      const current = prev.watched[showId] ?? [];
      const next = current.includes(episodeId)
        ? current.filter((id) => id !== episodeId)
        : [...current, episodeId];
      return {
        ...prev,
        watched: { ...prev.watched, [showId]: next },
        lastWatched: { ...prev.lastWatched, [showId]: new Date().toISOString() },
      };
    });
  }, []);

  const markSeasonWatched = useCallback((showId: string, seasonNumber: number, watched: boolean) => {
    const show = getShow(showId);
    if (!show) return;
    const season = show.seasons.find((s) => s.number === seasonNumber);
    if (!season) return;
    const ids = season.episodes.map((e) => e.id);
    setState((prev) => {
      const current = new Set(prev.watched[showId] ?? []);
      if (watched) {
        ids.forEach((id) => current.add(id));
      } else {
        ids.forEach((id) => current.delete(id));
      }
      return {
        ...prev,
        watched: { ...prev.watched, [showId]: Array.from(current) },
        lastWatched: { ...prev.lastWatched, [showId]: new Date().toISOString() },
      };
    });
  }, []);

  const isFollowing = useCallback((showId: string) => state.following.includes(showId), [state.following]);

  const toggleFollow = useCallback((showId: string) => {
    setState((prev) => ({
      ...prev,
      following: prev.following.includes(showId)
        ? prev.following.filter((id) => id !== showId)
        : [...prev.following, showId],
    }));
  }, []);

  const rateShow = useCallback((showId: string, rating: number) => {
    setState((prev) => ({ ...prev, ratings: { ...prev.ratings, [showId]: rating } }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(defaultState());
  }, []);

  const value = useMemo<StoreValue>(
    () => ({ state, isWatched, toggleEpisode, markSeasonWatched, isFollowing, toggleFollow, rateShow, resetProgress }),
    [state, isWatched, toggleEpisode, markSeasonWatched, isFollowing, toggleFollow, rateShow, resetProgress],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

export function watchedCount(state: WatchState, showId: string): number {
  return state.watched[showId]?.length ?? 0;
}

export function totalEpisodes(showId: string): number {
  const show = getShow(showId);
  if (!show) return 0;
  return show.seasons.reduce((sum, s) => sum + s.episodes.length, 0);
}

export function nextUnwatchedEpisode(state: WatchState, showId: string) {
  const show = getShow(showId);
  if (!show) return undefined;
  const watchedIds = new Set(state.watched[showId] ?? []);
  const eps = allEpisodesSorted(show).filter((e) => e.airDate <= '2026-07-03');
  return eps.find((e) => !watchedIds.has(e.id));
}

export function totalWatchedMinutes(state: WatchState): number {
  let minutes = 0;
  for (const show of shows) {
    const watchedIds = new Set(state.watched[show.id] ?? []);
    for (const season of show.seasons) {
      for (const ep of season.episodes) {
        if (watchedIds.has(ep.id)) minutes += ep.runtime;
      }
    }
  }
  return minutes;
}

export function totalWatchedEpisodes(state: WatchState): number {
  return Object.values(state.watched).reduce((sum, arr) => sum + arr.length, 0);
}

export function completedShowsCount(state: WatchState): number {
  return shows.filter((show) => {
    const total = show.seasons.reduce((sum, s) => sum + s.episodes.length, 0);
    const watched = state.watched[show.id]?.length ?? 0;
    return show.status === 'Ended' && total > 0 && watched === total;
  }).length;
}
