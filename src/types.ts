export interface Episode {
  id: string;
  season: number;
  number: number;
  title: string;
  overview: string;
  airDate: string; // ISO date
  runtime: number; // minutes
}

export interface Season {
  number: number;
  episodes: Episode[];
}

export type ShowStatus = 'Returning' | 'Ended' | 'New';

export interface Show {
  id: string;
  title: string;
  tagline: string;
  network: string;
  genres: string[];
  status: ShowStatus;
  rating: number; // 0-10
  summary: string;
  gradient: [string, string];
  seasons: Season[];
}

export interface Friend {
  id: string;
  name: string;
  handle: string;
  avatarColor: string;
  mutualShows: number;
}

export interface ActivityItem {
  id: string;
  friendId: string;
  showId: string;
  episodeLabel: string;
  action: 'watched' | 'rated' | 'started';
  rating?: number;
  timestamp: string; // ISO
}

export interface WatchState {
  // showId -> set of watched episode ids
  watched: Record<string, string[]>;
  // showId -> ISO timestamp of last watch action
  lastWatched: Record<string, string>;
  following: string[];
  ratings: Record<string, number>; // showId -> 1-10
}
