import React, { useState } from 'react';
import { Bookmark, Grid, Repeat2 } from 'lucide-react';
import type { Book, MarketplaceListing, Reader, ReviewPost, ShelfStatus } from '../types';
import { BookCover } from './BookCover';
import { StarRating } from './StarRating';

interface ProfileSectionProps {
  me: Reader;
  books: Book[];
  posts: ReviewPost[];
  listings: MarketplaceListing[];
  shelves: Record<string, ShelfStatus>;
  onOpenBook: (book: Book) => void;
  onOpenCreatePost: () => void;
  onOpenListModal: () => void;
}

type ProfileTab = 'grid' | 'want' | 'reading' | 'read' | 'saved' | 'listings';

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  me,
  books,
  posts,
  listings,
  shelves,
  onOpenBook,
  onOpenCreatePost,
  onOpenListModal,
}) => {
  const [tab, setTab] = useState<ProfileTab>('grid');

  const myPosts = posts.filter((p) => p.readerId === me.id);
  const savedPosts = posts.filter((p) => p.savedByMe);
  const myListings = listings.filter((l) => l.sellerId === me.id);
  const wantBooks = books.filter((b) => shelves[b.id] === 'want');
  const readingBooks = books.filter((b) => shelves[b.id] === 'reading');
  const readBooks = books.filter((b) => shelves[b.id] === 'read');

  const renderShelfBooks = (items: Book[], emptyMsg: string) => {
    if (items.length === 0) {
      return (
        <div className="rounded-2xl border border-dashed border-[#D8D0C4] bg-[#FFFDFB] p-12 text-center">
          <p className="font-serif text-[22px] text-[#1C1917]">{emptyMsg}</p>
        </div>
      );
    }
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((book) => (
          <button
            key={book.id}
            type="button"
            onClick={() => onOpenBook(book)}
            className="flex flex-col items-center text-center rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-5 hover:border-[#2C4C3B] transition-colors cursor-pointer group"
          >
            <BookCover
              title={book.title}
              author={book.author}
              cover={book.cover}
              size="md"
              className="group-hover:-translate-y-1 transition-transform"
            />
            <p className="mt-3 font-serif text-[18px] font-medium text-[#1C1917] leading-tight">
              {book.title}
            </p>
            <p className="text-[11.5px] text-[#6B6259] mb-1">{book.author}</p>
            <StarRating value={book.rating} size={10} />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="animate-fade-in-up">
      {/* Profile Header */}
      <div className="mb-10 rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-7 sm:p-9">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
          <div className="flex items-center gap-5">
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full font-serif text-[28px] font-medium text-[#FAF8F5]"
              style={{ backgroundColor: me.tone }}
            >
              {me.initials}
            </div>
            <div>
              <h1 className="font-serif text-[32px] font-medium leading-none text-[#1C1917]">
                {me.name}
              </h1>
              <p className="mt-1 text-[12.5px] text-[#8A8177]">
                {me.handle} · {me.city}
              </p>
              <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-[#5C554E]">
                {me.bio}
              </p>
            </div>
          </div>

          <div className="flex gap-6 sm:gap-8 border-t sm:border-t-0 border-[#EFEAE1] pt-4 sm:pt-0">
            <div className="text-center">
              <p className="font-serif text-[28px] font-medium leading-none text-[#1C1917]">
                {readBooks.length + 24}
              </p>
              <p className="mt-1 text-[10.5px] uppercase tracking-[0.12em] text-[#8A8177]">
                Read
              </p>
            </div>
            <div className="text-center">
              <p className="font-serif text-[28px] font-medium leading-none text-[#1C1917]">
                {wantBooks.length}
              </p>
              <p className="mt-1 text-[10.5px] uppercase tracking-[0.12em] text-[#8A8177]">
                Want
              </p>
            </div>
            <div className="text-center">
              <p className="font-serif text-[28px] font-medium leading-none text-[#1C1917]">
                {savedPosts.length}
              </p>
              <p className="mt-1 text-[10.5px] uppercase tracking-[0.12em] text-[#8A8177]">
                Saved
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-[#E4DDD2] pb-3">
        {(
          [
            { id: 'grid', label: 'Journal Grid', icon: Grid, count: myPosts.length },
            { id: 'reading', label: 'Reading', count: readingBooks.length },
            { id: 'want', label: 'Want to Read', count: wantBooks.length },
            { id: 'read', label: 'Read', count: readBooks.length },
            { id: 'saved', label: 'Saved Posts', icon: Bookmark, count: savedPosts.length },
            { id: 'listings', label: 'My Listings', icon: Repeat2, count: myListings.length },
          ] as const
        ).map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1C1917] text-[#FAF8F5]'
                  : 'text-[#6B6259] hover:bg-[#F3EFE9] hover:text-[#1C1917]'
              }`}
            >
              {t.label}{' '}
              <span className={active ? 'text-[#C8B088]' : 'text-[#9A9186]'}>
                {t.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {tab === 'grid' && (
        myPosts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D8D0C4] bg-[#FFFDFB] p-14 text-center">
            <p className="font-serif text-[26px] text-[#1C1917]">
              Your visual reading journal is waiting.
            </p>
            <p className="mt-2 text-[13px] text-[#6B6259]">
              Share a favorite line, rating, or cozy reading moment with the community.
            </p>
            <button
              type="button"
              onClick={onOpenCreatePost}
              className="mt-5 rounded-full bg-[#1C1917] px-5 py-2.5 text-[12.5px] font-medium text-[#FAF8F5] hover:bg-[#2C4C3B] transition-colors cursor-pointer"
            >
              Write your first review
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {myPosts.map((post) => {
              const book = books.find((b) => b.id === post.bookId) ?? books[0];
              return (
                <div
                  key={post.id}
                  onClick={() => onOpenBook(book)}
                  className="aspect-square rounded-2xl border border-[#E4DDD2] bg-[#EFEAE1] overflow-hidden relative flex items-center justify-center p-6 text-center cursor-pointer group"
                >
                  {post.image.startsWith('/') ? (
                    <img
                      src={post.image}
                      alt={book.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div>
                      <p className="font-editorial italic text-[17px] text-[#1C1917] line-clamp-4">
                        “{post.quote}”
                      </p>
                      <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[#5C554E]">
                        {book.title}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )
      )}

      {tab === 'reading' &&
        renderShelfBooks(readingBooks, 'Nothing marked as currently reading yet.')}
      {tab === 'want' &&
        renderShelfBooks(wantBooks, 'Your Want to Read shelf is currently open.')}
      {tab === 'read' &&
        renderShelfBooks(readBooks, 'Books you mark as Read appear on this shelf.')}

      {tab === 'saved' && (
        savedPosts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D8D0C4] bg-[#FFFDFB] p-12 text-center">
            <p className="font-serif text-[22px] text-[#1C1917]">
              Bookmark any review in the Feed to keep it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedPosts.map((post) => {
              const book = books.find((b) => b.id === post.bookId) ?? books[0];
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => onOpenBook(book)}
                  className="rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-5 text-left hover:border-[#2C4C3B] transition-colors cursor-pointer"
                >
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#8A8177] mb-2">
                    {book.title} · {book.author}
                  </p>
                  <p className="font-editorial italic text-[17px] leading-[1.45] text-[#1C1917] line-clamp-3">
                    “{post.quote}”
                  </p>
                  <p className="mt-3 text-[12px] text-[#6B6259] line-clamp-2">
                    {post.review}
                  </p>
                </button>
              );
            })}
          </div>
        )
      )}

      {tab === 'listings' && (
        myListings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D8D0C4] bg-[#FFFDFB] p-12 text-center">
            <p className="font-serif text-[24px] text-[#1C1917]">
              Share a book from your shelf.
            </p>
            <p className="mt-1.5 text-[13px] text-[#6B6259]">
              List any edition to sell, trade, or donate to another reader.
            </p>
            <button
              type="button"
              onClick={onOpenListModal}
              className="mt-5 rounded-full bg-[#1C1917] px-5 py-2.5 text-[12.5px] font-medium text-[#FAF8F5] hover:bg-[#2C4C3B] transition-colors cursor-pointer"
            >
              + List a Book
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {myListings.map((listing) => (
              <div
                key={listing.id}
                className="flex gap-4 rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-5"
              >
                <BookCover
                  title={listing.title}
                  author={listing.author}
                  cover={listing.cover}
                  size="sm"
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#2C4C3B] font-medium">
                    {listing.type}
                  </p>
                  <p className="font-serif text-[20px] font-medium text-[#1C1917]">
                    {listing.title}
                  </p>
                  <p className="text-[12px] text-[#6B6259]">{listing.author}</p>
                  <p className="mt-2 text-[12px] text-[#5C554E]">{listing.note}</p>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};
