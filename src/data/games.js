export const tagline = 'Custom Retro Games for Learning, Competition & Celebration.';

// Add future titles here. Only verified, playable entries should have a playUrl.
export const games = [
  {
    slug: 'kingdom-race', title: "Kingdom Race: The Lion's Gate",
    shortTitle: 'Kingdom Race', genre: 'Bible trivia · Combat',
    status: 'playable', featured: true, accent: 'gold', players: '1 player',
    artwork: '/images/kingdom-race-promo-1672.webp',
    artworkSrcSet: '/images/kingdom-race-promo-640.webp 640w, /images/kingdom-race-promo-960.webp 960w, /images/kingdom-race-promo-1672.webp 1671w',
    artworkWidth: 1671, artworkHeight: 941, artworkPresentation: 'official',
    artworkAlt: "Kingdom Race: The Lion’s Gate — official promotional artwork featuring Akobi, a glowing sword, and a moonlit castle. Help Akobi take the Kingdom.",
    description: 'Put your Scripture knowledge to the test in a single-player Bible trivia combat game with animated encounters and progression. Step into the arena, take on the challenge, and sharpen your knowledge through play.',
    shortDescription: 'Single-player Bible trivia combat. Face animated encounters and progress through the challenge.',
    features: ['Single-player Bible trivia', 'Animated combat encounters', 'Progression through play'],
    playUrl: 'https://lionsgate.callistadigital.com/',
    // Read-only verification: 2026-10-30, HTTP 200.
    destinationName: 'Lions Gate Sword Sharpener — Scripture Arcade',
  },
  {
    slug: 'coconut-escape', title: 'Coconut Escape', shortTitle: 'Coconut Escape',
    genre: 'Maze chase · Arcade action', status: 'playable', accent: 'mint', players: '1 player',
    artwork: '/images/coconut-escape.png',
    artworkWidth: 1672, artworkHeight: 941, artworkPresentation: 'official',
    artworkAlt: 'Coconut Escape cover artwork featuring Kai and Maya running along a tropical beach at sunset, surrounded by palm trees and coconuts.',
    description: 'Help Kai and Maya escape their horrible bosses and keep their extended vacation going! Gather every coconut to complete each level while staying out of your bosses’ reach. Drink a piña colada power-up to turn the tables and chase the bosses away so the vacation can continue. Lose your last life, and the vacation is over—it’s back to work!',
    shortDescription: 'Help Kai and Maya keep their vacation going! Collect every coconut, dodge their bosses, and grab a piña colada power-up to chase them away.',
    features: ['Collect every coconut to complete each level', 'Piña colada power-ups let you chase the bosses away', 'Lose your last life and head back to work', 'Keyboard, swipe and touch-pad controls'],
    playUrl: '/coconut-escape/',
    destinationName: 'Coconut Escape',
  },
  {
    slug: 'kai-maya-bahamas-vacation', title: "Kai and Maya's Bahamas Vacation: 3 Days of Fun",
    shortTitle: 'Kai & Maya’s Bahamas Vacation',
    genre: 'Side-scrolling · Platform adventure', status: 'playable', accent: 'blue', players: '1–2 players',
    artwork: '/images/kai-maya-bahamas-vacation-cover.png',
    artworkWidth: 1672, artworkHeight: 941, artworkPresentation: 'official',
    artworkAlt: "Official Kai and Maya's Bahamas Vacation cover, featuring Kai and Maya back-to-back with Coco on a tropical beach.",
    description: 'Start a tropical adventure with Kai Karter or Maya Mendoza on Paradise Beach. Explore the shoreline, collect Coco Bucks, and tackle beach enemies as you make your way to the resort. This free Level 1 demo is the first chapter of the planned three-day getaway; later levels are still in development.',
    shortDescription: 'Play the free Paradise Beach demo as Kai or Maya. Run, jump, swim, and explore the island.',
    features: ['Playable Level 1: Paradise Beach', 'Choose Kai Karter or Maya Mendoza', 'Collect Coco Bucks and encounter beach enemies', 'Keyboard and touch controls', 'World map preview of the three-day adventure'],
    playUrl: '/kai-maya-bahamas-vacation/',
    destinationName: "Kai and Maya's Bahamas Vacation: 3 Days of Fun",
  },
  {
    slug: 'scripture-invaders', title: 'Scripture Invaders', shortTitle: 'Scripture Invaders',
    genre: 'Scripture matching · Fixed shooter', status: 'coming-soon', accent: 'mint',
    artwork: '/images/scripture-invaders.svg',
    description: 'Match Scripture references to destroy incoming alien craft in a classic fixed-shooter format inspired by Space Invaders. A new way to connect quick thinking with biblical learning.',
    shortDescription: 'Match Scripture references to blast incoming alien craft. Learning meets fixed-shooter action.',
    features: ['Scripture-reference matching', 'Classic fixed-shooter inspiration', 'Educational arcade challenges'],
  },
  {
    slug: 'hoops-challenge', title: 'Hoops Challenge', shortTitle: 'Hoops Challenge',
    genre: 'Educational sports · Free throws', status: 'coming-soon', accent: 'orange', players: '2 players',
    artwork: '/images/hoops-challenge.svg',
    description: 'Go head-to-head in a two-player, split-screen educational free-throw competition. Answer questions to unlock shots, then aim and shoot from a behind-the-player perspective.',
    shortDescription: 'Answer to unlock a shot. Aim for the win. Two-player, split-screen free-throw competition.',
    features: ['Two-player split-screen competition', 'Answer questions to unlock shots', 'Aim and shoot from behind the player'],
  },
  {
    slug: 'adventure-rpg', title: 'Adventure RPG', shortTitle: 'Adventure RPG',
    genre: 'Exploration · Custom adventure', status: 'coming-soon', accent: 'blue',
    artwork: '/images/adventure-rpg.svg',
    description: 'Explore a customizable 16-bit top-down world filled with quests, dialogue, puzzles, and educational opportunities. Turn a learning experience or celebration into a story worth playing.',
    shortDescription: 'A world of quests, discoveries, and stories made personal.',
    features: ['16-bit top-down exploration', 'Quests, puzzles, and character dialogue', 'Customizable educational opportunities'],
  },
  {
    slug: 'co-op-beat-em-up', title: "Co-op Beat 'Em Up", shortTitle: "Co-op Beat 'Em Up",
    genre: 'Side-scrolling · Arcade action', status: 'coming-soon', accent: 'purple', players: '2 players',
    artwork: '/images/co-op-beat-em-up.svg',
    description: 'Team up for customizable, two-player side-scrolling arcade combat inspired by the beat-’em-up games of the early 1990s. Shared action, a shared mission, and room for your own story.',
    shortDescription: 'Team up. Take on the streets. Make the adventure your own.',
    features: ['Two-player cooperative action', 'Side-scrolling arcade combat', 'Customizable game concept'],
  },
];

export const featuredGame = games.find((game) => game.featured);
export const isPlayable = (game) => game.status === 'playable' && Boolean(game.playUrl);
