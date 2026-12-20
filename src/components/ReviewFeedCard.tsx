import React, { useState } from 'react';
import {
  Bookmark,
  Heart,
  MapPin,
  MessageCircle,
  Repeat2,
  Send,
  BookOpen,
} from 'lucide-react';
import type { Book, Reader, ReviewPost, ShelfStatus } from '../types';
import { BookCover } from './BookCover';
import { StarRating } from './StarRating';

interface ReviewFeedCardProps {
  post: ReviewPost;
  reader: Reader;
  book: Book;
  shelfStatus: ShelfStatus;
  onToggleLike: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onOpenBook: (book: Book) => void;
  onCycleShelf: (bookId: string, next: ShelfStatus) => void;
  onJumpToExchange: (query: string) => void;
}

export const ReviewFeedCard: React.FC<ReviewFeedCardProps> = ({
  post,
  reader,
  book,
  shelfStatus,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onOpenBook,
  onCycleShelf,
  onJumpToExchange,
}) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentText('');
    setShowComments(true);
  };

  const renderVisual = () => {
    if (post.image === 'card:editorial') {
      return (
        <div
          onClick={() => onOpenBook(book)}
          className="relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden bg-[#EFEAE1] p-8 sm:p-12 group"
        >
          {/* Subtle architectural arch motif */}
          <div className="pointer-events-none absolute inset-6 border border-[#1C1917]/10" />
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-7 sm:gap-10 max-w-lg">
            <BookCover
              title={book.title}
              author={book.author}
              cover={book.cover}
              size="lg"
              className="shrink-0 group-hover:-translate-y-1 transition-transform duration-300"
            />
            <div className="text-center sm:text-left">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8A8177] mb-3">
                Featured Passage
              </p>
              <blockquote className="font-editorial italic text-[20px] sm:text-[23px] leading-[1.38] text-[#1C1917]">
                “{post.quote}”
              </blockquote>
              <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-[#5C554E]">
                {book.title} · {book.author}
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (post.image === 'card:quote') {
      return (
        <div
          onClick={() => onOpenBook(book)}
          className="relative flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#23201E] px-8 py-12 text-center text-[#FAF8F5] group"
        >
          <div className="pointer-events-none absolute inset-5 border border-[#FAF8F5]/12" />
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#C8B088] mb-5">
            Marginalia · {book.genre}
          </p>
          <blockquote className="font-serif text-[26px] sm:text-[32px] italic font-normal leading-[1.28] max-w-md text-[#FAF8F5]">
            “{post.quote}”
          </blockquote>
          <span className="mt-6 h-px w-10 bg-[#C8B088]/60" />
          <p className="mt-4 text-[12px] tracking-[0.06em] text-[#E4DDD2]/80">
            {book.title} — {book.author}
          </p>
          <div className="mt-6 opacity-90 group-hover:opacity-100 transition-opacity">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F5]/20 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[#E4DDD2]">
              <BookOpen size={11} />
              View edition
            </span>
          </div>
        </div>
      );
    }

    return (
      <div
        onClick={() => onOpenBook(book)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#EFEAE1] group"
      >
        <img
          src={post.image}
          alt={`${book.title} reading moment by ${reader.name}`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
          loading="lazy"
        />
      </div>
    );
  };

  return (
    <article className="mb-10 overflow-hidden rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] shadow-[0_1px_2px_rgba(28,25,23,0.03)]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-serif text-[14px] font-medium text-[#FAF8F5]"
            style={{ backgroundColor: reader.tone }}
          >
            {reader.initials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-[13px] font-medium text-[#1C1917] truncate">
                {reader.name}
              </p>
              <span className="text-[11px] text-[#8A8177] hidden sm:inline">
                {reader.handle}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#8A8177]">
              <MapPin size={10} />
              <span className="truncate">{post.location}</span>
              <span>·</span>
              <span className="shrink-0">{post.createdAt}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            onCycleShelf(book.id, shelfStatus === 'want' ? 'none' : 'want')
          }
          className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
            shelfStatus === 'want'
              ? 'border-[#2C4C3B] bg-[#EBF0EC] text-[#2C4C3B]'
              : shelfStatus === 'read'
              ? 'border-[#8C6A32]/40 bg-[#F5EFE3] text-[#8C6A32]'
              : shelfStatus === 'reading'
              ? 'border-[#3C5266]/40 bg-[#EBF0F4] text-[#3C5266]'
              : 'border-[#DDD5C9] text-[#5C554E] hover:border-[#1C1917] hover:text-[#1C1917]'
          }`}
        >
          {shelfStatus === 'want'
            ? 'Want to Read ✓'
            : shelfStatus === 'read'
            ? 'Read'
            : shelfStatus === 'reading'
            ? 'Reading'
            : '+ Want to Read'}
        </button>
      </div>

      {/* Visual centerpiece */}
      {renderVisual()}

      {/* Book meta strip (Goodreads layer) */}
      <div className="flex items-center justify-between gap-4 border-b border-[#EFEAE1] bg-[#FAF8F5]/75 px-5 py-3">
        <button
          type="button"
          onClick={() => onOpenBook(book)}
          className="flex items-center gap-3 text-left group min-w-0 cursor-pointer"
        >
          <BookCover
            title={book.title}
            author={book.author}
            cover={book.cover}
            size="xs"
            className="shrink-0"
          />
          <div className="min-w-0">
            <p className="font-serif text-[17px] font-semibold leading-tight text-[#1C1917] group-hover:text-[#2C4C3B] transition-colors truncate">
              {book.title}
            </p>
            <p className="text-[11.5px] text-[#6B6259] truncate">
              {book.author} · <span className="text-[#8A8177]">{book.genre}</span>
            </p>
          </div>
        </button>

        <div className="flex flex-col items-end shrink-0">
          <StarRating value={post.rating} size={12} showValue />
          <p className="mt-0.5 text-[10px] text-[#8A8177]">{post.readingContext}</p>
        </div>
      </div>

      {/* Review prose */}
      <div className="px-5 pt-4 pb-3">
        {post.image !== 'card:editorial' && post.image !== 'card:quote' && (
          <blockquote className="mb-2.5 border-l-[1.5px] border-[#C8B088] pl-3.5 font-editorial italic text-[16px] leading-[1.45] text-[#2B2623]">
            “{post.quote}”
          </blockquote>
        )}
        <p className="text-[14px] leading-[1.68] text-[#3B3530]">{post.review}</p>
      </div>

      {/* Social action bar (Instagram layer) */}
      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => onToggleLike(post.id)}
            className="inline-flex items-center gap-1.5 text-[12px] text-[#5C554E] hover:text-[#9E4A36] transition-colors cursor-pointer"
          >
            <Heart
              size={18}
              strokeWidth={1.6}
              className={
                post.likedByMe ? 'fill-[#9E4A36] text-[#9E4A36]' : ''
              }
            />
            <span className="tabular-nums font-medium">{post.likes}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[12px] text-[#5C554E] hover:text-[#1C1917] transition-colors cursor-pointer"
          >
            <MessageCircle size={18} strokeWidth={1.6} />
            <span className="tabular-nums font-medium">{post.comments.length}</span>
          </button>

          <button
            type="button"
            onClick={() => onJumpToExchange(book.title)}
            className="inline-flex items-center gap-1.5 text-[12px] text-[#5C554E] hover:text-[#2C4C3B] transition-colors cursor-pointer"
            title="Find copies to buy, trade, or receive"
          >
            <Repeat2 size={17} strokeWidth={1.6} />
            <span className="hidden sm:inline text-[11.5px]">Find copy</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(post.id)}
          className="text-[#5C554E] hover:text-[#2C4C3B] transition-colors cursor-pointer"
          aria-label="Save post"
        >
          <Bookmark
            size={18}
            strokeWidth={1.6}
            className={post.savedByMe ? 'fill-[#1C1917] text-[#1C1917]' : ''}
          />
        </button>
      </div>

      {/* Expandable Comments */}
      {showComments && (
        <div className="border-t border-[#EFEAE1] bg-[#FAF8F5]/60 px-5 py-4 space-y-3">
          {post.comments.length === 0 ? (
            <p className="text-[12px] text-[#8A8177] italic">
              No notes yet. Start the conversation about this book.
            </p>
          ) : (
            <div className="space-y-2.5">
              {post.comments.map((comment) => (
                <div key={comment.id} className="text-[12.5px] leading-relaxed">
                  <span className="font-medium text-[#1C1917] mr-1.5">
                    {comment.authorName}
                  </span>
                  <span className="text-[#453F3A]">{comment.text}</span>
                  <span className="ml-2 text-[10.5px] text-[#9A9186]">
                    {comment.createdAt}
                  </span>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={submitComment} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Leave a margin note..."
              className="flex-1 rounded-full border border-[#DDD5C9] bg-[#FFFDFB] px-4 py-2 text-[12.5px] text-[#1C1917] placeholder:text-[#9A9186] focus:border-[#2C4C3B] focus:outline-none"
            />
            <button
              type="submit"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1C1917] text-[#FAF8F5] hover:bg-[#2C4C3B] transition-colors cursor-pointer"
              aria-label="Post comment"
            >
              <Send size={13} />
            </button>
          </form>
        </div>
      )}
    </article>
  );
};
