export type Genre =
  | 'Literary Fiction'
  | 'Speculative & Sci-Fi'
  | 'Mystery & Noir'
  | 'Philosophy & Essays'
  | 'Poetry'
  | 'History & Memoir'
  | 'Fantasy & Folklore'
  | 'Design & Culture';

export type ShelfStatus = 'none' | 'want' | 'reading' | 'read';

export type ExchangeType = 'buy' | 'trade' | 'sell' | 'donate';

export type Pace = 'Slow & Reflective' | 'Measured' | 'Brisk & Absorbing';

export type CoverMotif = 'arch' | 'circle' | 'lines' | 'frame' | 'diamond' | 'split' | 'wave' | 'dot';

export interface BookCoverStyle {
  bg: string;
  fg: string;
  accent: string;
  motif: CoverMotif;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: Genre;
  year: number;
  pages: number;
  rating: number;
  reviewCount: number;
  pace: Pace;
  moods: string[];
  synopsis: string;
  excerpt: string;
  tags: string[];
  cover: BookCoverStyle;
}

export interface Reader {
  id: string;
  name: string;
  handle: string;
  city: string;
  bio: string;
  booksThisYear: number;
  followers: number;
  initials: string;
  tone: string;
  currentlyReading?: string;
  note?: string;
}

export interface Comment {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  createdAt: string;
}

export interface ReviewPost {
  id: string;
  readerId: string;
  bookId: string;
  image: string;
  rating: number;
  quote: string;
  review: string;
  readingContext: string;
  location: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  savedByMe: boolean;
  comments: Comment[];
}

export interface MarketplaceListing {
  id: string;
  bookId?: string;
  title: string;
  author: string;
  genre: Genre;
  sellerId: string;
  sellerName: string;
  sellerHandle: string;
  type: ExchangeType;
  condition: 'Fine' | 'Very Good' | 'Good' | 'Annotated Copy';
  price: number | null;
  tradeFor?: string;
  city: string;
  shipping: boolean;
  note: string;
  postedAt: string;
  cover: BookCoverStyle;
  requestedByMe: boolean;
}

export interface ReadingProgressItem {
  bookId: string;
  currentPage: number;
  startedAt: string;
}

export interface HabitProfile {
  yearlyGoal: number;
  preferredTime: 'Early Morning' | 'Midday' | 'Golden Hour' | 'Late Night';
  preferredFormat: 'Hardcover' | 'Paperback' | 'E-reader' | 'Audiobook';
  currentStreakDays: number;
  longestStreakDays: number;
  avgMinutesPerDay: number;
  weeklyMinutes: { day: string; minutes: number }[];
  monthlyReading: { month: string; books: number; pages: number }[];
  currentlyReading: ReadingProgressItem[];
  favoriteMoods: string[];
}

export type ActiveSection =
  | 'feed'
  | 'genres'
  | 'habits'
  | 'curator'
  | 'exchange'
  | 'profile';
