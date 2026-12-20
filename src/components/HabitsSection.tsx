import React, { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Check, Clock, Flame, Minus, Plus, Sparkles } from 'lucide-react';
import { MOODS } from '../data/seedData';
import type { ActiveSection, Book, HabitProfile, ShelfStatus } from '../types';
import { BookCover } from './BookCover';

interface HabitsSectionProps {
  books: Book[];
  shelves: Record<string, ShelfStatus>;
  habits: HabitProfile;
  onUpdateHabits: (next: HabitProfile) => void;
  onUpdateProgress: (bookId: string, newPage: number) => void;
  onMarkFinished: (bookId: string) => void;
  onOpenBook: (book: Book) => void;
  onSelectSection: (section: ActiveSection) => void;
}

export const HabitsSection: React.FC<HabitsSectionProps> = ({
  books,
  shelves,
  habits,
  onUpdateHabits,
  onUpdateProgress,
  onMarkFinished,
  onOpenBook,
  onSelectSection,
}) => {
  const booksReadCount = Object.values(shelves).filter((s) => s === 'read').length + 24;
  const challengePct = Math.min(
    100,
    Math.round((booksReadCount / Math.max(1, habits.yearlyGoal)) * 100)
  );
  const totalSixMonthPages = habits.monthlyReading.reduce((acc, m) => acc + m.pages, 0);

  const genreBalance = useMemo(() => {
    const counts: Record<string, number> = {
      'Literary Fiction': 9,
      'Philosophy & Essays': 6,
      'Speculative & Sci-Fi': 5,
      'History & Memoir': 4,
      Poetry: 2,
      'Design & Culture': 2,
    };
    books.forEach((book) => {
      const s = shelves[book.id];
      if (s === 'read' || s === 'reading') {
        counts[book.genre] = (counts[book.genre] ?? 0) + 1;
      }
    });
    const entries = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const max = Math.max(...entries.map((e) => e[1]), 1);
    return entries.map(([genre, count]) => ({
      genre,
      count,
      pct: Math.round((count / max) * 100),
    }));
  }, [books, shelves]);

  const toggleMood = (mood: string) => {
    const exists = habits.favoriteMoods.includes(mood);
    const nextMoods = exists
      ? habits.favoriteMoods.filter((m) => m !== mood)
      : [...habits.favoriteMoods, mood];
    onUpdateHabits({ ...habits, favoriteMoods: nextMoods });
  };

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8A8177] mb-2">
            Personal Rhythm
          </p>
          <h1 className="font-serif text-[40px] sm:text-[48px] font-medium leading-[1.06] text-[#1C1917]">
            Your Reading Habits
          </h1>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5C554E]">
            Quiet metrics to help you notice when, how, and why you read — never noisy
            gamification. Your preferences below gently steer the AI Curator.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectSection('curator')}
          className="inline-flex w-fit shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-[#2C4C3B] px-5 py-2.5 text-[12.5px] font-medium text-[#FAF8F5] hover:bg-[#1C1917] transition-colors cursor-pointer"
        >
          <Sparkles size={14} />
          Curate from my habits
        </button>
      </div>

      {/* Top KPI Row */}
      <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#8A8177]">
              Annual Goal
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  onUpdateHabits({
                    ...habits,
                    yearlyGoal: Math.max(5, habits.yearlyGoal - 1),
                  })
                }
                className="flex h-6 w-6 items-center justify-center rounded-full border border-[#DDD5C9] text-[#5C554E] hover:border-[#1C1917] cursor-pointer"
                aria-label="Decrease yearly goal"
              >
                <Minus size={11} />
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateHabits({
                    ...habits,
                    yearlyGoal: Math.min(200, habits.yearlyGoal + 1),
                  })
                }
                className="flex h-6 w-6 items-center justify-center rounded-full border border-[#DDD5C9] text-[#5C554E] hover:border-[#1C1917] cursor-pointer"
                aria-label="Increase yearly goal"
              >
                <Plus size={11} />
              </button>
            </div>
          </div>
          <p className="font-serif text-[38px] font-medium text-[#1C1917] leading-none">
            {booksReadCount}
            <span className="text-[20px] font-normal text-[#8A8177]">
              {' '}
              / {habits.yearlyGoal}
            </span>
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-[#EFEAE1] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2C4C3B] transition-all duration-500"
              style={{ width: `${challengePct}%` }}
            />
          </div>
          <p className="mt-2 text-[11.5px] text-[#6B6259]">
            {challengePct}% complete · {Math.max(0, habits.yearlyGoal - booksReadCount)} to go
          </p>
        </div>

        <div className="rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#8A8177]">
              Reading Streak
            </span>
            <Flame size={15} className="text-[#9E4A36]" />
          </div>
          <p className="font-serif text-[38px] font-medium text-[#1C1917] leading-none tabular-nums">
            {habits.currentStreakDays}
            <span className="text-[17px] font-normal text-[#8A8177] ml-1.5">days</span>
          </p>
          <p className="mt-5 text-[11.5px] text-[#6B6259]">
            Personal best: {habits.longestStreakDays} consecutive nights
          </p>
        </div>

        <div className="rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#8A8177]">
              Daily Average
            </span>
            <Clock size={15} className="text-[#3C5266]" />
          </div>
          <p className="font-serif text-[38px] font-medium text-[#1C1917] leading-none tabular-nums">
            {habits.avgMinutesPerDay}
            <span className="text-[17px] font-normal text-[#8A8177] ml-1.5">min</span>
          </p>
          <p className="mt-5 text-[11.5px] text-[#6B6259]">
            Peak focus: {habits.preferredTime}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#8A8177]">
              Six-Month Pages
            </span>
          </div>
          <p className="font-serif text-[38px] font-medium text-[#1C1917] leading-none tabular-nums">
            {totalSixMonthPages.toLocaleString()}
          </p>
          <p className="mt-5 text-[11.5px] text-[#6B6259]">
            Mostly read in {habits.preferredFormat.toLowerCase()} editions
          </p>
        </div>
      </div>

      {/* Currently Reading Interactive Progress */}
      <div className="mb-8 rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6 sm:p-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8A8177]">
              Active Log
            </p>
            <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
              Currently Reading
            </h2>
          </div>
          <span className="text-[12px] text-[#6B6259]">
            Slide or tap +15 to log tonight’s pages
          </span>
        </div>

        {habits.currentlyReading.length === 0 ? (
          <p className="text-[13px] text-[#6B6259] italic py-6">
            Nothing open on your nightstand right now. Visit Genres or AI Curator to start a book.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {habits.currentlyReading.map((item) => {
              const book = books.find((b) => b.id === item.bookId);
              if (!book) return null;
              const pct = Math.min(100, Math.round((item.currentPage / book.pages) * 100));
              return (
                <div
                  key={item.bookId}
                  className="flex gap-5 rounded-xl border border-[#EFEAE1] bg-[#FAF8F5] p-5"
                >
                  <button
                    type="button"
                    onClick={() => onOpenBook(book)}
                    className="shrink-0 cursor-pointer"
                  >
                    <BookCover
                      title={book.title}
                      author={book.author}
                      cover={book.cover}
                      size="md"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <p className="text-[10.5px] text-[#8A8177]">
                        Started {item.startedAt}
                      </p>
                      <h3 className="font-serif text-[22px] font-medium text-[#1C1917] leading-tight truncate">
                        {book.title}
                      </h3>
                      <p className="text-[12px] text-[#6B6259] mb-3">{book.author}</p>

                      <input
                        type="range"
                        min={0}
                        max={book.pages}
                        value={item.currentPage}
                        onChange={(e) =>
                          onUpdateProgress(book.id, Number(e.target.value))
                        }
                        className="w-full accent-[#2C4C3B] cursor-pointer"
                        aria-label={`Reading progress for ${book.title}`}
                      />
                      <div className="mt-1 flex items-center justify-between text-[11.5px] text-[#5C554E] tabular-nums">
                        <span>
                          Page {item.currentPage} of {book.pages}
                        </span>
                        <span className="font-medium text-[#2C4C3B]">{pct}%</span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProgress(
                            book.id,
                            Math.min(book.pages, item.currentPage + 15)
                          )
                        }
                        className="rounded-full border border-[#CFC6B8] bg-[#FFFDFB] px-3 py-1 text-[11px] font-medium text-[#1C1917] hover:border-[#2C4C3B] transition-colors cursor-pointer"
                      >
                        +15 pages
                      </button>
                      <button
                        type="button"
                        onClick={() => onMarkFinished(book.id)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#2C4C3B] px-3 py-1 text-[11px] font-medium text-[#FAF8F5] hover:bg-[#1C1917] transition-colors cursor-pointer"
                      >
                        <Check size={11} />
                        Mark Finished
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Charts Row */}
      <div className="mb-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
          <div className="mb-5">
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8A8177]">
              This Week
            </p>
            <h2 className="font-serif text-[24px] font-medium text-[#1C1917]">
              Minutes Read per Day
            </h2>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={habits.weeklyMinutes} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFEAE1" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B6259', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#8A8177', fontSize: 11 }}
                  width={32}
                />
                <Tooltip
                  cursor={{ fill: '#F3EFE9' }}
                  contentStyle={{
                    backgroundColor: '#FFFDFB',
                    border: '1px solid #E4DDD2',
                    borderRadius: 12,
                    fontSize: 12,
                    color: '#1C1917',
                  }}
                />
                <Bar dataKey="minutes" fill="#2C4C3B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
          <div className="mb-5">
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8A8177]">
              Six-Month Momentum
            </p>
            <h2 className="font-serif text-[24px] font-medium text-[#1C1917]">
              Pages Completed
            </h2>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={habits.monthlyReading}>
                <defs>
                  <linearGradient id="pageFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9E783A" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#9E783A" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFEAE1" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B6259', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#8A8177', fontSize: 11 }}
                  width={40}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFDFB',
                    border: '1px solid #E4DDD2',
                    borderRadius: 12,
                    fontSize: 12,
                    color: '#1C1917',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="pages"
                  stroke="#9E783A"
                  strokeWidth={2}
                  fill="url(#pageFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Genre Balance & Reading Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6">
          <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8A8177] mb-1">
            Taste Map
          </p>
          <h2 className="font-serif text-[24px] font-medium text-[#1C1917] mb-5">
            Genre Balance
          </h2>
          <div className="space-y-4">
            {genreBalance.map((item) => (
              <div key={item.genre}>
                <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                  <span className="text-[#1C1917] font-medium">{item.genre}</span>
                  <span className="text-[#8A8177] tabular-nums">{item.count} books</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#EFEAE1] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#2C4C3B]/85 transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6 space-y-6">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8A8177] mb-1">
              Habits & Rituals
            </p>
            <h2 className="font-serif text-[24px] font-medium text-[#1C1917]">
              Reading Preferences
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-[11.5px] font-medium text-[#5C554E] mb-2.5">
                Preferred Reading Window
              </p>
              <div className="flex flex-wrap gap-2">
                {(['Early Morning', 'Midday', 'Golden Hour', 'Late Night'] as const).map(
                  (time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => onUpdateHabits({ ...habits, preferredTime: time })}
                      className={`rounded-full px-3 py-1.5 text-[11.5px] transition-colors cursor-pointer ${
                        habits.preferredTime === time
                          ? 'bg-[#1C1917] text-[#FAF8F5]'
                          : 'bg-[#F3EFE9] text-[#5C554E] hover:text-[#1C1917]'
                      }`}
                    >
                      {time}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <p className="text-[11.5px] font-medium text-[#5C554E] mb-2.5">
                Favorite Format
              </p>
              <div className="flex flex-wrap gap-2">
                {(['Hardcover', 'Paperback', 'E-reader', 'Audiobook'] as const).map(
                  (fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => onUpdateHabits({ ...habits, preferredFormat: fmt })}
                      className={`rounded-full px-3 py-1.5 text-[11.5px] transition-colors cursor-pointer ${
                        habits.preferredFormat === fmt
                          ? 'bg-[#1C1917] text-[#FAF8F5]'
                          : 'bg-[#F3EFE9] text-[#5C554E] hover:text-[#1C1917]'
                      }`}
                    >
                      {fmt}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div>
            <p className="text-[11.5px] font-medium text-[#5C554E] mb-2.5">
              Moods you reach for most{' '}
              <span className="text-[#8A8177] font-normal">(powers AI Curator)</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {MOODS.map((mood) => {
                const active = habits.favoriteMoods.includes(mood);
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => toggleMood(mood)}
                    className={`rounded-full border px-3 py-1 text-[11.5px] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#2C4C3B] bg-[#EBF0EC] text-[#2C4C3B] font-medium'
                        : 'border-[#E4DDD2] bg-[#FAF8F5] text-[#6B6259] hover:border-[#B8AE9E]'
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
