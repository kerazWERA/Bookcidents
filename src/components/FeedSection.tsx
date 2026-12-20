import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type {
  ActiveSection,
  Book,
  HabitProfile,
  MarketplaceListing,
  Reader,
  ReviewPost,
  ShelfStatus,
} from '../types';
import { StoriesBar } from './StoriesBar';
import { ReviewFeedCard } from './ReviewFeedCard';
import { BookCover } from './BookCover';

interface FeedSectionProps {
  posts: ReviewPost[];
  readers: Reader[];
  books: Book[];
  shelves: Record<string, ShelfStatus>;
  habits: HabitProfile;
  listings: MarketplaceListing[];
  onToggleLike: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onOpenBook: (book: Book) => void;
  onOpenStory: (reader: Reader) => void;
  onCycleShelf: (bookId: string, next: ShelfStatus) => void;
  onSelectSection: (section: ActiveSection) => void;
  onJumpToExchange: (query: string) => void;
  onOpenCreatePost: () => void;
}

const BADGE_MAP: Record<MarketplaceListing['type'], string> = {
  buy: 'bg-[#EBF0EC] text-[#2C4C3B]',
  trade: 'bg-[#EBF0F4] text-[#3C5266]',
  sell: 'bg-[#F6ECE9] text-[#9E4A36]',
  donate: 'bg-[#F5EFE3] text-[#8C6A32]',
};

export const FeedSection: React.FC<FeedSectionProps> = ({
  posts,
  readers,
  books,
  shelves,
  habits,
  listings,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onOpenBook,
  onOpenStory,
  onCycleShelf,
  onSelectSection,
  onJumpToExchange,
  onOpenCreatePost,
}) => {
  const booksReadCount = Object.values(shelves).filter((s) => s === 'read').length + 24;
  const challengePct = Math.min(100, Math.round((booksReadCount / habits.yearlyGoal) * 100));

  return (
    <div className="animate-fade-in-up">
      {/* Editorial Hero Strip */}
      <section className="mb-10 overflow-hidden rounded-2xl border border-[#E4DDD2] bg-[#F3EFE9]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between p-7 sm:p-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8A8177] mb-3">
                A quiet social library
              </p>
              <h1 className="font-serif text-[38px] sm:text-[48px] font-medium leading-[1.06] tracking-[-0.02em] text-[#1C1917]">
                Where happy accidents lead to your next book.
              </h1>
              <p className="mt-4 max-w-md text-[14px] leading-[1.68] text-[#5C554E]">
                Share visual reviews, keep honest reading notes, understand your reading
                habits, and buy, trade, sell, or donate beloved editions with fellow readers.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectSection('curator')}
                className="inline-flex items-center gap-2 rounded-full bg-[#2C4C3B] px-5 py-2.5 text-[12.5px] font-medium text-[#FAF8F5] hover:bg-[#1C1917] transition-colors cursor-pointer"
              >
                <Sparkles size={14} />
                Ask AI Curator
              </button>
              <button
                type="button"
                onClick={() => onSelectSection('exchange')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CFC6B8] bg-[#FAF8F5] px-5 py-2.5 text-[12.5px] font-medium text-[#1C1917] hover:border-[#1C1917] transition-colors cursor-pointer"
              >
                Browse Exchange
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[240px] lg:min-h-[340px]">
            <img
              src="/images/hero-editorial.jpg"
              alt="Sunlit linen-bound book beside ceramic espresso cup on travertine table"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Main two-column editorial layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Stories + Instagram x Goodreads Feed */}
        <div className="lg:col-span-8">
          <StoriesBar readers={readers} onOpenStory={onOpenStory} />

          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
              Community Journal
            </h2>
            <button
              type="button"
              onClick={onOpenCreatePost}
              className="text-[12px] font-medium text-[#2C4C3B] hover:underline underline-offset-4 cursor-pointer"
            >
              + Post a review
            </button>
          </div>

          <div>
            {posts.map((post) => {
              const reader = readers.find((r) => r.id === post.readerId) ?? readers[0];
              const book = books.find((b) => b.id === post.bookId) ?? books[0];
              return (
                <ReviewFeedCard
                  key={post.id}
                  post={post}
                  reader={reader}
                  book={book}
                  shelfStatus={shelves[book.id] ?? 'none'}
                  onToggleLike={onToggleLike}
                  onToggleSave={onToggleSave}
                  onAddComment={onAddComment}
                  onOpenBook={onOpenBook}
                  onCycleShelf={onCycleShelf}
                  onJumpToExchange={onJumpToExchange}
                />
              );
            })}
          </div>
        </div>

        {/* Right: Quiet Sticky Sidebar */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {/* Yearly Reading Challenge mini-card */}
          <div className="rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8A8177]">
                2026 Reading Habit
              </p>
              <button
                type="button"
                onClick={() => onSelectSection('habits')}
                className="text-[11px] font-medium text-[#2C4C3B] hover:underline underline-offset-4 cursor-pointer"
              >
                Full insights
              </button>
            </div>
            <div className="flex items-baseline justify-between">
              <p className="font-serif text-[34px] font-medium text-[#1C1917] leading-none">
                {booksReadCount}
                <span className="text-[18px] text-[#8A8177] font-normal">
                  {' '}
                  / {habits.yearlyGoal}
                </span>
              </p>
              <span className="text-[12px] font-medium text-[#2C4C3B] tabular-nums">
                {challengePct}%
              </span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EFEAE1]">
              <div
                className="h-full rounded-full bg-[#2C4C3B] transition-all duration-500"
                style={{ width: `${challengePct}%` }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[11.5px] text-[#6B6259]">
              <span>{habits.currentStreakDays}-day reading streak</span>
              <span>{habits.avgMinutesPerDay} min/day</span>
            </div>
          </div>

          {/* Currently reading quick preview */}
          <div className="rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8A8177] mb-4">
              On Your Nightstand
            </p>
            <div className="space-y-4">
              {habits.currentlyReading.slice(0, 2).map((item) => {
                const book = books.find((b) => b.id === item.bookId);
                if (!book) return null;
                const pct = Math.round((item.currentPage / book.pages) * 100);
                return (
                  <button
                    key={item.bookId}
                    type="button"
                    onClick={() => onOpenBook(book)}
                    className="flex w-full items-center gap-3.5 text-left group cursor-pointer"
                  >
                    <BookCover
                      title={book.title}
                      author={book.author}
                      cover={book.cover}
                      size="sm"
                      className="shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-[17px] font-medium text-[#1C1917] leading-tight truncate group-hover:text-[#2C4C3B] transition-colors">
                        {book.title}
                      </p>
                      <p className="text-[11px] text-[#8A8177] truncate mb-2">
                        {book.author}
                      </p>
                      <div className="h-1 w-full rounded-full bg-[#EFEAE1] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#9E783A]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[10.5px] text-[#6B6259] tabular-nums">
                        Page {item.currentPage} of {book.pages} · {pct}%
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fresh in Buy/Trade/Sell/Donate Exchange */}
          <div className="rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8A8177]">
                Fresh on the Exchange
              </p>
              <button
                type="button"
                onClick={() => onSelectSection('exchange')}
                className="text-[11px] font-medium text-[#2C4C3B] hover:underline underline-offset-4 cursor-pointer"
              >
                See all
              </button>
            </div>
            <div className="space-y-3.5">
              {listings.slice(0, 4).map((listing) => (
                <button
                  key={listing.id}
                  type="button"
                  onClick={() => onJumpToExchange(listing.title)}
                  className="flex w-full items-center justify-between gap-3 text-left border-b border-[#F2ECE3] pb-3 last:border-b-0 last:pb-0 hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-serif text-[16px] font-medium text-[#1C1917] leading-tight truncate">
                      {listing.title}
                    </p>
                    <p className="text-[11px] text-[#8A8177] truncate">
                      {listing.sellerName} · {listing.city}
                    </p>
                  </div>
                  <div className="flex flex-col items-end shrink-0 gap-1">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.08em] ${BADGE_MAP[listing.type]}`}
                    >
                      {listing.type}
                    </span>
                    <span className="text-[11px] font-medium text-[#1C1917] tabular-nums">
                      {listing.price !== null
                        ? `$${listing.price}`
                        : listing.type === 'donate'
                        ? 'Free'
                        : 'Swap'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
