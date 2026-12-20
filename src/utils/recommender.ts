import type { Book, Genre, Pace, ShelfStatus } from '../types';

export interface CuratorQuery {
  prompt: string;
  genres: Genre[];
  moods: string[];
  pace: Pace | 'Any';
  maxPages: number | null;
}

export interface RecommendationResult {
  book: Book;
  matchScore: number;
  reason: string;
  highlights: string[];
}

const KEYWORD_MAP: Record<string, { tags?: string[]; moods?: string[]; genres?: Genre[] }> = {
  rain: { moods: ['Rainy Afternoon', 'Atmospheric'], tags: ['Coastal', 'Winter'] },
  rainy: { moods: ['Rainy Afternoon', 'Atmospheric'] },
  cozy: { moods: ['Restorative', 'Tender'], tags: ['Gentle', 'Slow Living'] },
  warm: { moods: ['Tender', 'Hopeful', 'Restorative'], tags: ['Warm'] },
  slow: { moods: ['Contemplative', 'Restorative'], tags: ['Slow Living'] },
  sad: { moods: ['Melancholic', 'Contemplative'], tags: ['Memory'] },
  grief: { moods: ['Melancholic', 'Contemplative'], tags: ['Memory'] },
  japan: { tags: ['Japan', 'Translated Feel', 'Stationery'] },
  city: { tags: ['Cities', 'Travel'], genres: ['History & Memoir'] },
  cities: { tags: ['Cities', 'Travel'], genres: ['History & Memoir'] },
  space: { genres: ['Speculative & Sci-Fi'], tags: ['Soft Sci-Fi', 'Archives'] },
  sci: { genres: ['Speculative & Sci-Fi'] },
  future: { genres: ['Speculative & Sci-Fi'] },
  mystery: { genres: ['Mystery & Noir'], tags: ['Puzzle', 'Locked Room'] },
  clue: { genres: ['Mystery & Noir'], tags: ['Puzzle'] },
  book: { tags: ['Rare Books', 'Book Culture', 'Marginalia', 'Libraries', 'Reading Life'] },
  library: { tags: ['Libraries', 'Archives', 'Book Culture'] },
  art: { genres: ['Design & Culture'], tags: ['Architecture', 'Aesthetics'] },
  architecture: { genres: ['Design & Culture'], tags: ['Architecture'] },
  poem: { genres: ['Poetry'], tags: ['Modern Poetry', 'Lyrical'] },
  poetry: { genres: ['Poetry'], tags: ['Modern Poetry'] },
  short: { tags: ['Short Read'] },
  night: { moods: ['Nocturnal'], tags: ['Late Night'] },
  essay: { genres: ['Philosophy & Essays'], tags: ['Essays', 'Notebooks'] },
  nature: { tags: ['Botany', 'Botanical', 'Eco-Fiction', 'Coastal'] },
  plant: { tags: ['Botany', 'Botanical'] },
  magic: { genres: ['Fantasy & Folklore'], tags: ['Magical Realism', 'Mythic'] },
  winter: { tags: ['Winter', 'Coastal'] },
  travel: { tags: ['Travel', 'Cities'], genres: ['History & Memoir'] },
  memoir: { genres: ['History & Memoir'] },
};

export function generateRecommendations(
  books: Book[],
  query: CuratorQuery,
  shelves: Record<string, ShelfStatus>,
  favoriteMoods: string[],
  excludeAlreadyRead = true
): RecommendationResult[] {
  const promptLower = query.prompt.toLowerCase();
  const promptTokens = promptLower
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3);

  const scored = books
    .filter((book) => {
      if (excludeAlreadyRead && (shelves[book.id] === 'read' || shelves[book.id] === 'reading')) {
        return false;
      }
      return true;
    })
    .map((book) => {
      let rawScore = 44;
      const highlights: string[] = [];

      // Genre alignment
      if (query.genres.length > 0) {
        if (query.genres.includes(book.genre)) {
          rawScore += 18;
          highlights.push(book.genre);
        } else {
          rawScore -= 10;
        }
      }

      // Explicit moods
      const matchedMoods = book.moods.filter((m) => query.moods.includes(m));
      if (matchedMoods.length > 0) {
        rawScore += matchedMoods.length * 6.5;
        highlights.push(...matchedMoods.slice(0, 2));
      }

      // Habit-derived moods boost
      const habitMoods = book.moods.filter((m) => favoriteMoods.includes(m));
      if (habitMoods.length > 0) {
        rawScore += habitMoods.length * 2.5;
      }

      // Pace match
      if (query.pace !== 'Any') {
        if (book.pace === query.pace) {
          rawScore += 10;
          highlights.push(book.pace);
        } else {
          rawScore -= 6;
        }
      }

      // Length constraint
      if (query.maxPages !== null) {
        if (book.pages <= query.maxPages) {
          rawScore += 8;
          highlights.push(`${book.pages} pages`);
        } else {
          rawScore -= Math.min(20, (book.pages - query.maxPages) * 0.14);
        }
      }

      // Natural language semantic keyword matching
      const haystack = `${book.title} ${book.author} ${book.genre} ${book.synopsis} ${book.tags.join(' ')} ${book.moods.join(' ')}`.toLowerCase();
      let promptHits = 0;

      for (const token of promptTokens) {
        if (haystack.includes(token)) {
          rawScore += 7.5;
          promptHits += 1;
        }
        const mapped = KEYWORD_MAP[token];
        if (mapped) {
          if (mapped.genres?.includes(book.genre)) {
            rawScore += 16;
            promptHits += 1;
          }
          if (mapped.moods?.some((m) => book.moods.includes(m))) {
            rawScore += 5.5;
            promptHits += 1;
          }
          if (mapped.tags?.some((t) => book.tags.includes(t))) {
            rawScore += 9;
            promptHits += 1;
          }
        }
      }

      // Quality tiebreaker
      rawScore += (book.rating - 4.0) * 5;

      // Craft a human, literary rationale
      let reason = '';
      if (promptHits > 0 && query.prompt.trim().length > 0) {
        reason = `Echoes the tone you asked for — "${query.prompt.trim().slice(0, 62)}${query.prompt.trim().length > 62 ? '…' : ''}" — with ${book.pace.toLowerCase()} prose and notes of ${book.tags.slice(0, 2).join(' and ').toLowerCase()}.`;
      } else if (matchedMoods.length > 0 && query.genres.length > 0) {
        reason = `Bridges your interest in ${book.genre.toLowerCase()} with a distinctly ${matchedMoods[0].toLowerCase()} atmosphere, paced cleanly across ${book.pages} pages.`;
      } else if (matchedMoods.length > 0) {
        reason = `Selected for its ${matchedMoods.join(', ').toLowerCase()} register — a natural match for readers who gravitate toward ${book.tags[0].toLowerCase()} storytelling.`;
      } else if (habitMoods.length > 0) {
        reason = `Aligned with your reading habit profile (${habitMoods[0].toLowerCase()} tone), rated ${book.rating.toFixed(1)} by ${book.reviewCount} community readers.`;
      } else {
        reason = `A standout in ${book.genre.toLowerCase()} admired for its craft, carrying threads of ${book.tags.slice(0, 2).join(' and ').toLowerCase()}.`;
      }

      return {
        book,
        rawScore,
        reason,
        highlights: Array.from(new Set(highlights)).slice(0, 3),
      };
    })
    .sort((a, b) => b.rawScore - a.rawScore);

  const topRaw = scored[0]?.rawScore ?? 100;
  return scored.slice(0, 4).map((item, idx) => {
    const gap = Math.max(0, topRaw - item.rawScore);
    const matchScore = Math.max(
      73,
      Math.min(97, Math.round(96 - gap * 0.55 - idx * 1.4))
    );
    return {
      book: item.book,
      matchScore,
      reason: item.reason,
      highlights: item.highlights,
    };
  });
}
