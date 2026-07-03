import type { Episode, Season, Show } from '../types';

const DAY = 24 * 60 * 60 * 1000;
const TODAY = new Date('2026-07-03T00:00:00Z').getTime();

function iso(offsetDays: number): string {
  return new Date(TODAY + offsetDays * DAY).toISOString().slice(0, 10);
}

interface SeasonSpec {
  count: number;
  startOffset: number; // days from today for episode 1
  gapDays: number; // days between episodes
  runtime: number;
  titles: string[];
}

function buildSeasons(showId: string, specs: SeasonSpec[]): Season[] {
  return specs.map((spec, si) => {
    const episodes: Episode[] = [];
    for (let i = 0; i < spec.count; i++) {
      const num = i + 1;
      episodes.push({
        id: `${showId}-s${si + 1}e${num}`,
        season: si + 1,
        number: num,
        title: spec.titles[i] ?? `Episode ${num}`,
        overview:
          'The story continues to unfold as alliances shift and secrets from the past resurface.',
        airDate: iso(spec.startOffset + i * spec.gapDays),
        runtime: spec.runtime,
      });
    }
    return { number: si + 1, episodes };
  });
}

export const shows: Show[] = [
  {
    id: 'ember-city',
    title: 'Ember City',
    tagline: 'Every family has a fire it hides.',
    network: 'HBM',
    genres: ['Drama', 'Crime'],
    status: 'Returning',
    rating: 8.7,
    summary:
      'A dynasty of firefighters-turned-real-estate moguls in a city built on ash fights to keep its empire from collapsing.',
    gradient: ['#ff7a1a', '#7a1aff'],
    seasons: buildSeasons('ember-city', [
      {
        count: 8,
        startOffset: -240,
        gapDays: 7,
        runtime: 52,
        titles: [
          'Ashfall',
          'The Deed',
          'Kindling',
          'Backdraft',
          'Smoke Signals',
          'The Long Burn',
          'Embers',
          'What Remains',
        ],
      },
      {
        count: 8,
        startOffset: -30,
        gapDays: 7,
        runtime: 55,
        titles: [
          'Rebuild',
          'Fault Lines',
          'The Inspector',
          'Controlled Burn',
          'Salvage',
          'The Offer',
          "Slow Bleed",
          'Firewall',
        ],
      },
    ]),
  },
  {
    id: 'north-star-academy',
    title: 'North Star Academy',
    tagline: 'Class is never really out.',
    network: 'Freeform+',
    genres: ['Teen', 'Drama'],
    status: 'Returning',
    rating: 7.9,
    summary:
      'Five scholarship students navigate an elite boarding school where the real curriculum is survival.',
    gradient: ['#3aa0ff', '#8e5bff'],
    seasons: buildSeasons('north-star-academy', [
      {
        count: 10,
        startOffset: -180,
        gapDays: 7,
        runtime: 42,
        titles: [
          'Orientation',
          'Legacy Kids',
          'Curfew',
          'The Formal',
          'Midterms',
          'Bonfire',
          'Scholarship',
          'Winter Break',
          'The Vote',
          'Finals',
        ],
      },
      {
        count: 6,
        startOffset: -3,
        gapDays: 7,
        runtime: 44,
        titles: [
          'New Semester',
          'Rush Week',
          'The Understudy',
          'Away Game',
          'Parents Weekend',
          'The Reckoning',
        ],
      },
    ]),
  },
  {
    id: 'the-quiet-hour',
    title: 'The Quiet Hour',
    tagline: 'Something wakes at 3 a.m.',
    network: 'Nocturne',
    genres: ['Horror', 'Mystery'],
    status: 'Returning',
    rating: 8.3,
    summary:
      'A small town discovers that everyone who falls asleep between 3 and 4 a.m. shares the same dream — and it is getting worse.',
    gradient: ['#7a1aff', '#1a1f2e'],
    seasons: buildSeasons('the-quiet-hour', [
      {
        count: 8,
        startOffset: -90,
        gapDays: 7,
        runtime: 48,
        titles: [
          'Lights Out',
          'The Dream Log',
          'Sleepwalkers',
          'REM',
          'The Third Voice',
          'Night Shift',
          'Vigil',
          'Wake',
        ],
      },
    ]),
  },
  {
    id: 'kettle-and-vine',
    title: 'Kettle & Vine',
    tagline: 'Love, simmered slowly.',
    network: 'Freeform+',
    genres: ['Comedy', 'Romance'],
    status: 'Returning',
    rating: 7.4,
    summary:
      'Two rival chefs are forced to share a food truck for a season — and maybe a life.',
    gradient: ['#ffb020', '#ff5f7a'],
    seasons: buildSeasons('kettle-and-vine', [
      {
        count: 12,
        startOffset: -160,
        gapDays: 7,
        runtime: 28,
        titles: [
          'Two Trucks',
          'The Health Inspector',
          'Farmers Market',
          'Catering Gig',
          'Food Critic',
          'The Recipe',
          'Rainy Day',
          'Pop-Up',
          'Family Dinner',
          'The Investor',
          'Closing Time',
          'Second Course',
        ],
      },
      {
        count: 4,
        startOffset: 4,
        gapDays: 7,
        runtime: 28,
        titles: ['Grand Reopening', 'The Wedding Job', 'Menu Change', 'Full Circle'],
      },
    ]),
  },
  {
    id: 'blacktide',
    title: 'Blacktide',
    tagline: 'The sea remembers everything.',
    network: 'HBM',
    genres: ['Thriller', 'Drama'],
    status: 'Ended',
    rating: 9.0,
    summary:
      'A missing trawler crew washes ashore a year later with no memory of where they have been — or who they have become.',
    gradient: ['#0d3b4f', '#3aa0ff'],
    seasons: buildSeasons('blacktide', [
      {
        count: 6,
        startOffset: -400,
        gapDays: 7,
        runtime: 58,
        titles: [
          'Washed Up',
          'Missing Time',
          'The Manifest',
          'Undertow',
          'Salt',
          'Fathoms',
        ],
      },
      {
        count: 6,
        startOffset: -300,
        gapDays: 7,
        runtime: 58,
        titles: [
          'Low Tide',
          'The Wreck',
          'Ballast',
          'Deadweight',
          'Slack Water',
          'The Last Voyage',
        ],
      },
    ]),
  },
  {
    id: 'circuit-breakers',
    title: 'Circuit Breakers',
    tagline: 'The grid has a mind of its own.',
    network: 'Wavelength',
    genres: ['Sci-Fi', 'Action'],
    status: 'Returning',
    rating: 8.1,
    summary:
      'When the national power grid becomes self-aware, a crew of linemen and hackers race to stop it from rewriting the rules of the world.',
    gradient: ['#29c76f', '#0b0e14'],
    seasons: buildSeasons('circuit-breakers', [
      {
        count: 10,
        startOffset: -70,
        gapDays: 7,
        runtime: 50,
        titles: [
          'Blackout',
          'Rolling Brownout',
          'Substation',
          'Ghost Load',
          'Surge',
          'The Patch',
          'Failover',
          'Air Gap',
          'Overclock',
          'Grounded',
        ],
      },
      {
        count: 6,
        startOffset: 11,
        gapDays: 7,
        runtime: 50,
        titles: [
          'Cold Start',
          'The Backbone',
          'Redundancy',
          'Brown Out',
          'Islanding',
          'Black Start',
        ],
      },
    ]),
  },
  {
    id: 'paper-crowns',
    title: 'Paper Crowns',
    tagline: 'The throne is made of receipts.',
    network: 'HBM',
    genres: ['Drama', 'Satire'],
    status: 'New',
    rating: 8.5,
    summary:
      'A discount furniture empire becomes a battleground when the founder steps down and her four children start counting knives.',
    gradient: ['#ff5f7a', '#ffb020'],
    seasons: buildSeasons('paper-crowns', [
      {
        count: 8,
        startOffset: -14,
        gapDays: 7,
        runtime: 54,
        titles: [
          'Step Down',
          'The Warehouse',
          'Quarterly Numbers',
          'The Buyout',
          'Family Meeting',
          'Leverage',
          'The Vote',
          'Fine Print',
        ],
      },
    ]),
  },
  {
    id: 'lunar-triage',
    title: 'Lunar Triage',
    tagline: 'Emergency medicine, 240,000 miles from home.',
    network: 'Wavelength',
    genres: ['Sci-Fi', 'Medical'],
    status: 'Returning',
    rating: 7.6,
    summary:
      'The overworked medical staff of humanity\'s first lunar colony deal with zero-gravity trauma and even worse office politics.',
    gradient: ['#8e5bff', '#3aa0ff'],
    seasons: buildSeasons('lunar-triage', [
      {
        count: 10,
        startOffset: -50,
        gapDays: 7,
        runtime: 45,
        titles: [
          'First Shift',
          'Decompression',
          'Regolith Lung',
          'The Airlock Incident',
          'Low-G Bone Loss',
          'Quarantine',
          'Solar Flare',
          'The Supply Ship',
          'Bedside Manner',
          'Splashdown',
        ],
      },
    ]),
  },
  {
    id: 'the-understudy',
    title: 'The Understudy',
    tagline: 'She knew every line but her own.',
    network: 'Nocturne',
    genres: ['Drama', 'Mystery'],
    status: 'Ended',
    rating: 8.9,
    summary:
      'A Broadway understudy finally gets her shot at the lead — right after the star mysteriously disappears.',
    gradient: ['#1a1f2e', '#ff7a1a'],
    seasons: buildSeasons('the-understudy', [
      {
        count: 8,
        startOffset: -500,
        gapDays: 7,
        runtime: 50,
        titles: [
          'Opening Night',
          'The Understudy',
          'Blocking',
          'Notes',
          'The Standby',
          'Previews',
          'Curtain Call',
          'Encore',
        ],
      },
    ]),
  },
  {
    id: 'small-claims',
    title: 'Small Claims',
    tagline: 'Justice, but make it petty.',
    network: 'Freeform+',
    genres: ['Comedy'],
    status: 'Returning',
    rating: 7.2,
    summary:
      'A mockumentary following the overworked clerks of a small claims court where every case is somehow personal.',
    gradient: ['#ffb020', '#29c76f'],
    seasons: buildSeasons('small-claims', [
      {
        count: 13,
        startOffset: -120,
        gapDays: 7,
        runtime: 24,
        titles: [
          'Docket 47',
          'The Fence Dispute',
          'Wedding Deposit',
          'Emotional Support Goat',
          'The Group Chat',
          'Pool Guy',
          'Security Deposit',
          'The Landlord',
          'Dog Sitting Gone Wrong',
          'The Wedding Band',
          'Storage Unit',
          'Small Print',
          'Verdict',
        ],
      },
      {
        count: 3,
        startOffset: 2,
        gapDays: 7,
        runtime: 24,
        titles: ['Reopened', 'The Appeal', 'Chambers'],
      },
    ]),
  },
];

export function getShow(id: string): Show | undefined {
  return shows.find((s) => s.id === id);
}

export function allEpisodesSorted(show: Show): Episode[] {
  return show.seasons.flatMap((s) => s.episodes).sort((a, b) => {
    if (a.season !== b.season) return a.season - b.season;
    return a.number - b.number;
  });
}
