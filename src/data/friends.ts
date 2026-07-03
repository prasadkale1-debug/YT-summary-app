import type { ActivityItem, Friend } from '../types';

export const friends: Friend[] = [
  { id: 'f1', name: 'Maya Chen', handle: '@mayac', avatarColor: '#ff7a1a', mutualShows: 6 },
  { id: 'f2', name: 'Diego Ruiz', handle: '@diegor', avatarColor: '#3aa0ff', mutualShows: 4 },
  { id: 'f3', name: 'Priya Nair', handle: '@priyan', avatarColor: '#29c76f', mutualShows: 9 },
  { id: 'f4', name: 'Sam Okafor', handle: '@samo', avatarColor: '#8e5bff', mutualShows: 3 },
  { id: 'f5', name: 'Ella Novak', handle: '@ellan', avatarColor: '#ffb020', mutualShows: 5 },
];

export const activity: ActivityItem[] = [
  {
    id: 'a1',
    friendId: 'f1',
    showId: 'ember-city',
    episodeLabel: 'S2E6 · The Offer',
    action: 'watched',
    timestamp: '2026-07-02T21:14:00Z',
  },
  {
    id: 'a2',
    friendId: 'f3',
    showId: 'paper-crowns',
    episodeLabel: 'S1E8 · Fine Print',
    action: 'rated',
    rating: 9,
    timestamp: '2026-07-02T18:40:00Z',
  },
  {
    id: 'a3',
    friendId: 'f2',
    showId: 'circuit-breakers',
    episodeLabel: 'S1',
    action: 'started',
    timestamp: '2026-07-01T15:05:00Z',
  },
  {
    id: 'a4',
    friendId: 'f5',
    showId: 'the-quiet-hour',
    episodeLabel: 'S1E7 · Vigil',
    action: 'watched',
    timestamp: '2026-07-01T09:22:00Z',
  },
  {
    id: 'a5',
    friendId: 'f4',
    showId: 'kettle-and-vine',
    episodeLabel: 'S2',
    action: 'rated',
    rating: 8,
    timestamp: '2026-06-30T20:11:00Z',
  },
  {
    id: 'a6',
    friendId: 'f3',
    showId: 'lunar-triage',
    episodeLabel: 'S1E9 · Bedside Manner',
    action: 'watched',
    timestamp: '2026-06-30T12:47:00Z',
  },
];
