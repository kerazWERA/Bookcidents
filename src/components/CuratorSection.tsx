import React, { useState } from 'react';
import { Repeat2, Sparkles, Wand2 } from 'lucide-react';
import { GENRES, MOODS } from '../data/seedData';
import type { Book, Genre, HabitProfile, Pace, ShelfStatus } from '../types';
import {
  generateRecommendations,
  type RecommendationResult,
} from '../utils/recommender';
import { BookCover } from './BookCover';
import { StarRating } from './StarRating';

interface CuratorSectionProps {
  books: Book[];
  shelves: Record<string, ShelfStatus>;
  habits: HabitProfile;
  onOpenBook: (book: Book) => void;
  onCycleShelf: (bookId: string, next: ShelfStatus) => void;
  onJumpToExchange: (query: string) => void;
}

const PROMPT_PRESETS = [
  'Rainy Sunday mystery with rare books and quiet rooms',
  'Gentle Japanese fiction under 250 pages that feels like warm tea',
  'Hopeful botanical sci-fi for late-night reading',
  'Reflective essays on cities, memory, and annotated notebooks',
];

export const CuratorSection: React.FC<CuratorSectionProps> = ({
  books,
  shelves,
  habits,
  onOpenBook,
  onCycleShelf,
  onJumpToExchange,
}) => {
  const [prompt, setPrompt] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>(
    habits.favoriteMoods.slice(0, 2)
  );
  const [pace, setPace] = useState<Pace | 'Any'>('Any');
  const [maxPages, setMaxPages] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<RecommendationResult[]>(() =>
    generateRecommendations(
      books,
      {
        prompt: '',
        genres: [],
        moods: habits.favoriteMoods.slice(0, 2),
        pace: 'Any',
        maxPages: null,
      },
      shelves,
      habits.favoriteMoods,
      false
    )
  );
  const [hasCuratedOnce, setHasCuratedOnce] = useState(false);

  const toggleGenre = (genre: Genre) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const toggleMood = (mood: string) => {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  const handleGenerate = (overridePrompt?: string) => {
    const effectivePrompt = overridePrompt !== undefined ? overridePrompt : prompt;
    if (overridePrompt !== undefined) setPrompt(overridePrompt);
    setIsGenerating(true);

    setTimeout(() => {
      const recs = generateRecommendations(
        books,
        {
          prompt: effectivePrompt,
          genres: selectedGenres,
          moods: selectedMoods,
          pace,
          maxPages,
        },
        shelves,
        habits.favoriteMoods,
        true
      );
      // Fallback if user read every filtered book
      const finalRecs =
        recs.length > 0
          ? recs
          : generateRecommendations(
              books,
              {
                prompt: effectivePrompt,
                genres: selectedGenres,
                moods: selectedMoods,
                pace,
                maxPages,
              },
              shelves,
              habits.favoriteMoods,
              false
            );
      setResults(finalRecs);
      setHasCuratedOnce(true);
      setIsGenerating(false);
    }, 520);
  };

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-10 max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#8A8177] mb-2">
          Smart Recommendations
        </p>
        <h1 className="font-serif text-[40px] sm:text-[48px] font-medium leading-[1.06] text-[#1C1917]">
          The AI Book Curator
        </h1>
        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5C554E]">
          Describe a feeling, a city, a kind of weather, or a sentence you miss. Our
          curator blends your prompt with your reading habits ({habits.preferredTime.toLowerCase()}{' '}
          · {habits.favoriteMoods.slice(0, 2).join(' & ').toLowerCase()}) to surface thoughtful next reads.
        </p>
      </div>

      {/* Prompt Studio Card */}
      <div className="mb-10 rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6 sm:p-8 shadow-[0_1px_3px_rgba(28,25,23,0.03)]">
        <label
          htmlFor="curator-prompt"
          className="block text-[11px] uppercase tracking-[0.18em] text-[#8A8177] mb-3"
        >
          What are you in the mood to disappear into?
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="curator-prompt"
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder="e.g. A slow coastal novel with found letters and autumn weather..."
            className="flex-1 rounded-xl border border-[#DDD5C9] bg-[#FAF8F5] px-4 py-3.5 font-editorial text-[16px] text-[#1C1917] placeholder:text-[#9A9186] focus:border-[#2C4C3B] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => handleGenerate()}
            disabled={isGenerating}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2C4C3B] px-6 py-3.5 text-[13px] font-medium text-[#FAF8F5] hover:bg-[#1C1917] disabled:opacity-70 transition-colors cursor-pointer"
          >
            <Sparkles size={15} />
            {isGenerating ? 'Curating…' : 'Generate Suggestions'}
          </button>
        </div>

        {/* Poetic quick prompts */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-[11px] text-[#8A8177] mr-1">Try:</span>
          {PROMPT_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleGenerate(preset)}
              className="rounded-full border border-[#E4DDD2] bg-[#FAF8F5] px-3 py-1 text-[11.5px] text-[#5C554E] hover:border-[#2C4C3B] hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              “{preset}”
            </button>
          ))}
        </div>

        {/* Secondary fine-tuning filters */}
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-[#EFEAE1] pt-6">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium text-[#5C554E] mb-2">
              Preferred Genres
            </p>
            <div className="flex flex-wrap gap-1.5">
              {GENRES.map((g) => {
                const active = selectedGenres.includes(g.name);
                return (
                  <button
                    key={g.name}
                    type="button"
                    onClick={() => toggleGenre(g.name)}
                    className={`rounded-full px-2.5 py-1 text-[11px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1917] text-[#FAF8F5]'
                        : 'bg-[#F3EFE9] text-[#5C554E] hover:text-[#1C1917]'
                    }`}
                  >
                    {g.short}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium text-[#5C554E] mb-2">Mood Notes</p>
            <div className="flex flex-wrap gap-1.5">
              {MOODS.slice(0, 8).map((mood) => {
                const active = selectedMoods.includes(mood);
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => toggleMood(mood)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors cursor-pointer ${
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

          <div className="lg:col-span-3 space-y-3">
            <div>
              <p className="text-[11px] font-medium text-[#5C554E] mb-1.5">Pace</p>
              <select
                value={pace}
                onChange={(e) => setPace(e.target.value as Pace | 'Any')}
                className="w-full rounded-lg border border-[#DDD5C9] bg-[#FAF8F5] px-3 py-1.5 text-[12px] text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none"
              >
                <option value="Any">Any pace</option>
                <option value="Slow & Reflective">Slow & Reflective</option>
                <option value="Measured">Measured</option>
                <option value="Brisk & Absorbing">Brisk & Absorbing</option>
              </select>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#5C554E] mb-1.5">Length</p>
              <div className="flex gap-1.5">
                {[
                  { label: 'Any', val: null },
                  { label: '≤220p', val: 220 },
                  { label: '≤300p', val: 300 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setMaxPages(opt.val)}
                    className={`flex-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      maxPages === opt.val
                        ? 'bg-[#1C1917] text-[#FAF8F5]'
                        : 'bg-[#F3EFE9] text-[#5C554E]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wand2 size={15} className="text-[#2C4C3B]" />
          <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
            {hasCuratedOnce ? 'Tailored for You' : 'Quiet Matches from Your Habits'}
          </h2>
        </div>
        <span className="text-[11.5px] text-[#8A8177]">
          Smart semantic match · Instant client-side engine
        </span>
      </div>

      {/* Recommendation Cards */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-opacity duration-300 ${
          isGenerating ? 'opacity-45' : 'opacity-100'
        }`}
      >
        {results.map(({ book, matchScore, reason, highlights }) => {
          const status = shelves[book.id] ?? 'none';
          return (
            <div
              key={book.id}
              className="flex flex-col rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-6 transition-all hover:border-[#C2B8A7]"
            >
              <div className="flex items-start gap-5">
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

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF0EC] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#2C4C3B] tabular-nums">
                      {matchScore}% match
                    </span>
                    <StarRating value={book.rating} size={11} showValue />
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBook(book)}
                    className="text-left cursor-pointer"
                  >
                    <h3 className="font-serif text-[24px] font-medium leading-tight text-[#1C1917] hover:text-[#2C4C3B] transition-colors">
                      {book.title}
                    </h3>
                  </button>
                  <p className="text-[12.5px] text-[#6B6259]">
                    {book.author} · {book.pages}p
                  </p>

                  <p className="mt-3 rounded-xl bg-[#FAF8F5] border border-[#EFEAE1] px-3.5 py-2.5 text-[12px] leading-[1.58] text-[#453F3A]">
                    <span className="font-medium text-[#2C4C3B]">Why it fits: </span>
                    {reason}
                  </p>
                </div>
              </div>

              <blockquote className="mt-4 border-l-[1.5px] border-[#C8B088] pl-3 font-editorial italic text-[14.5px] text-[#3B3530]">
                “{book.excerpt}”
              </blockquote>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F2ECE3]">
                <div className="flex flex-wrap gap-1.5">
                  {highlights.length > 0
                    ? highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full bg-[#F3EFE9] px-2.5 py-0.5 text-[10px] text-[#5C554E]"
                        >
                          {h}
                        </span>
                      ))
                    : book.tags.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-[#F3EFE9] px-2.5 py-0.5 text-[10px] text-[#5C554E]"
                        >
                          {t}
                        </span>
                      ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onJumpToExchange(book.title)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DDD5C9] px-3 py-1.5 text-[11px] text-[#5C554E] hover:border-[#1C1917] hover:text-[#1C1917] transition-colors cursor-pointer"
                  >
                    <Repeat2 size={12} />
                    Find copy
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onCycleShelf(book.id, status === 'want' ? 'none' : 'want')
                    }
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                      status === 'want'
                        ? 'bg-[#EBF0EC] text-[#2C4C3B]'
                        : 'bg-[#1C1917] text-[#FAF8F5] hover:bg-[#2C4C3B]'
                    }`}
                  >
                    {status === 'want' ? 'Saved ✓' : '+ Want to Read'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle developer/deployment note */}
      <div className="mt-8 rounded-xl border border-[#EFEAE1] bg-[#F3EFE9]/70 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#5C554E]">
        <p>
          Powered out of the box by BOOKCIDENTS’ local habit-aware recommendation engine
          — zero API keys needed to deploy.
        </p>
        <p className="text-[11px] text-[#8A8177] shrink-0">
          Swap in Gemini / OpenAI anytime via <code className="font-mono text-[#1C1917]">src/utils/recommender.ts</code>
        </p>
      </div>
    </div>
  );
};
