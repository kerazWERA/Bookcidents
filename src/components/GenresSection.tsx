import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { GENRES } from '../data/seedData';
import type { Book, Genre, Pace, ShelfStatus } from '../types';
import { BookCover } from './BookCover';
import { StarRating } from './StarRating';

interface GenresSectionProps {
  books: Book[];
  shelves: Record<string, ShelfStatus>;
  onOpenBook: (book: Book) => void;
  onCycleShelf: (bookId: string, next: ShelfStatus) => void;
}

export const GenresSection: React.FC<GenresSectionProps> = ({
  books,
  shelves,
  onOpenBook,
  onCycleShelf,
}) => {
  const [selectedGenre, setSelectedGenre] = useState<Genre | 'All'>('All');
  const [selectedPace, setSelectedPace] = useState<Pace | 'All'>('All');
  const [search, setSearch] = useState('');

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      if (selectedGenre !== 'All' && b.genre !== selectedGenre) return false;
      if (selectedPace !== 'All' && b.pace !== selectedPace) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${b.title} ${b.author} ${b.genre} ${b.tags.join(' ')} ${b.moods.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [books, selectedGenre, selectedPace, search]);

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-10 max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#8A8177] mb-2">
          Curated Shelves
        </p>
        <h1 className="font-serif text-[40px] sm:text-[48px] font-medium leading-[1.06] text-[#1C1917]">
          Browse by Genre
        </h1>
        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5C554E]">
          Explore the community library arranged by literary mood, rhythm, and craft.
          Select any shelf below to filter editions or open a book for community notes.
        </p>
      </div>

      {/* Editorial Genre Cards Grid */}
      <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GENRES.map((genre) => {
          const isActive = selectedGenre === genre.name;
          const shelfCount = books.filter((b) => b.genre === genre.name).length;
          return (
            <button
              key={genre.name}
              type="button"
              onClick={() =>
                setSelectedGenre(isActive ? 'All' : genre.name)
              }
              className={`group rounded-xl border p-5 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                  : 'border-[#E4DDD2] bg-[#FFFDFB] hover:border-[#B8AE9E] text-[#1C1917]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: isActive ? '#C8B088' : genre.accent,
                  }}
                />
                <span
                  className={`text-[10.5px] tabular-nums ${
                    isActive ? 'text-[#E4DDD2]/80' : 'text-[#8A8177]'
                  }`}
                >
                  {shelfCount} featured
                </span>
              </div>
              <h2 className="font-serif text-[22px] font-medium leading-tight">
                {genre.name}
              </h2>
              <p
                className={`mt-2 text-[12px] leading-[1.55] ${
                  isActive ? 'text-[#E4DDD2]/85' : 'text-[#6B6259]'
                }`}
              >
                {genre.tagline}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filter & Search Bar */}
      <div className="mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-y border-[#E4DDD2] py-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <SlidersHorizontal size={14} className="text-[#8A8177] shrink-0 mr-1" />
          {(['All', 'Slow & Reflective', 'Measured', 'Brisk & Absorbing'] as const).map(
            (pace) => (
              <button
                key={pace}
                type="button"
                onClick={() => setSelectedPace(pace)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11.5px] font-medium transition-colors cursor-pointer ${
                  selectedPace === pace
                    ? 'bg-[#2C4C3B] text-[#FAF8F5]'
                    : 'bg-[#F3EFE9] text-[#5C554E] hover:text-[#1C1917]'
                }`}
              >
                {pace === 'All' ? 'All Paces' : pace}
              </button>
            )
          )}
        </div>

        <div className="relative md:w-72">
          <Search
            size={14}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8177]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by title, author, mood..."
            className="w-full rounded-full border border-[#DDD5C9] bg-[#FFFDFB] pl-9 pr-4 py-2 text-[12.5px] text-[#1C1917] placeholder:text-[#9A9186] focus:border-[#2C4C3B] focus:outline-none"
          />
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-[12.5px] text-[#6B6259]">
          Showing <span className="font-medium text-[#1C1917]">{filteredBooks.length}</span>{' '}
          {filteredBooks.length === 1 ? 'edition' : 'editions'}
          {selectedGenre !== 'All' && (
            <>
              {' '}
              in <span className="font-medium text-[#1C1917]">{selectedGenre}</span>
            </>
          )}
        </p>
        {(selectedGenre !== 'All' || selectedPace !== 'All' || search) && (
          <button
            type="button"
            onClick={() => {
              setSelectedGenre('All');
              setSelectedPace('All');
              setSearch('');
            }}
            className="text-[12px] text-[#9E4A36] hover:underline underline-offset-4 cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Book Grid */}
      {filteredBooks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8D0C4] bg-[#FFFDFB] p-14 text-center">
          <p className="font-serif text-[24px] text-[#1C1917]">
            No editions match this exact shelf.
          </p>
          <p className="mt-2 text-[13px] text-[#6B6259]">
            Try clearing a pace filter or exploring another genre.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => {
            const status = shelves[book.id] ?? 'none';
            return (
              <div
                key={book.id}
                className="flex flex-col rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-5 transition-all hover:border-[#C8BFAF] group"
              >
                <div className="flex gap-5">
                  <button
                    type="button"
                    onClick={() => onOpenBook(book)}
                    className="shrink-0 cursor-pointer focus:outline-none"
                  >
                    <BookCover
                      title={book.title}
                      author={book.author}
                      cover={book.cover}
                      size="md"
                      className="group-hover:-translate-y-1 transition-transform duration-300"
                    />
                  </button>

                  <div className="flex flex-col justify-between min-w-0 flex-1 py-0.5">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#8A8177] mb-1">
                        {book.genre}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenBook(book)}
                        className="text-left cursor-pointer"
                      >
                        <h3 className="font-serif text-[21px] font-semibold leading-[1.15] text-[#1C1917] group-hover:text-[#2C4C3B] transition-colors">
                          {book.title}
                        </h3>
                      </button>
                      <p className="mt-0.5 text-[12px] text-[#6B6259]">
                        {book.author}
                      </p>
                      <div className="mt-2.5">
                        <StarRating value={book.rating} size={11} showValue />
                        <p className="mt-1 text-[11px] text-[#8A8177]">
                          {book.pages} pages · {book.year}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onCycleShelf(
                          book.id,
                          status === 'none'
                            ? 'want'
                            : status === 'want'
                            ? 'reading'
                            : status === 'reading'
                            ? 'read'
                            : 'none'
                        )
                      }
                      className={`mt-3 w-fit rounded-full border px-3 py-1 text-[10.5px] font-medium transition-colors cursor-pointer ${
                        status === 'read'
                          ? 'border-[#8C6A32]/40 bg-[#F5EFE3] text-[#8C6A32]'
                          : status === 'reading'
                          ? 'border-[#3C5266]/40 bg-[#EBF0F4] text-[#3C5266]'
                          : status === 'want'
                          ? 'border-[#2C4C3B] bg-[#EBF0EC] text-[#2C4C3B]'
                          : 'border-[#DDD5C9] text-[#5C554E] hover:border-[#1C1917]'
                      }`}
                    >
                      {status === 'read'
                        ? 'Read ✓'
                        : status === 'reading'
                        ? 'Currently Reading'
                        : status === 'want'
                        ? 'Want to Read ✓'
                        : '+ Add to Shelf'}
                    </button>
                  </div>
                </div>

                <p className="mt-4 text-[12.5px] leading-[1.6] text-[#5C554E] line-clamp-2">
                  {book.synopsis}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5 pt-3 border-t border-[#F2ECE3]">
                  {book.moods.slice(0, 3).map((mood) => (
                    <span
                      key={mood}
                      className="rounded-full bg-[#F3EFE9] px-2.5 py-0.5 text-[10px] text-[#5C554E]"
                    >
                      {mood}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
