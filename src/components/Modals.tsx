import React, { useState } from 'react';
import { Repeat2, Search, X } from 'lucide-react';
import { GENRES } from '../data/seedData';
import type {
  Book,
  BookCoverStyle,
  ExchangeType,
  Genre,
  MarketplaceListing,
  Reader,
  ShelfStatus,
} from '../types';
import { BookCover } from './BookCover';
import { StarRating } from './StarRating';

const COVER_PRESETS: BookCoverStyle[] = [
  { bg: '#2C4C3B', fg: '#F3EFE9', accent: '#C8B088', motif: 'circle' },
  { bg: '#EAE2D3', fg: '#1C1917', accent: '#9E4A36', motif: 'lines' },
  { bg: '#2A3C4C', fg: '#F5F2EC', accent: '#D4B483', motif: 'arch' },
  { bg: '#8D4735', fg: '#FAF5EE', accent: '#E8D5BA', motif: 'dot' },
  { bg: '#6E5A47', fg: '#FAF8F5', accent: '#E4D4BE', motif: 'wave' },
];

const ModalShell: React.FC<{
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  maxWidth?: string;
}> = ({ onClose, title, children, maxWidth = 'max-w-xl' }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/45 backdrop-blur-[2px] p-4"
    onClick={onClose}
  >
    <div
      className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] shadow-2xl p-6 sm:p-8`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between mb-5">
        {title ? (
          <h2 className="font-serif text-[26px] font-medium text-[#1C1917] leading-none">
            {title}
          </h2>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDD5C9] text-[#5C554E] hover:border-[#1C1917] hover:text-[#1C1917] cursor-pointer"
          aria-label="Close modal"
        >
          <X size={15} />
        </button>
      </div>
      {children}
    </div>
  </div>
);

export const BookDetailModal: React.FC<{
  book: Book;
  shelfStatus: ShelfStatus;
  matchingListings: MarketplaceListing[];
  onClose: () => void;
  onSetShelf: (bookId: string, status: ShelfStatus) => void;
  onJumpToExchange: (query: string) => void;
}> = ({
  book,
  shelfStatus,
  matchingListings,
  onClose,
  onSetShelf,
  onJumpToExchange,
}) => (
  <ModalShell onClose={onClose} maxWidth="max-w-2xl">
    <div className="flex flex-col sm:flex-row gap-7">
      <div className="flex flex-col items-center shrink-0">
        <BookCover
          title={book.title}
          author={book.author}
          cover={book.cover}
          size="xl"
        />
        <div className="mt-4 flex flex-wrap justify-center gap-1.5 w-44">
          {(['want', 'reading', 'read'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() =>
                onSetShelf(book.id, shelfStatus === status ? 'none' : status)
              }
              className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                shelfStatus === status
                  ? 'bg-[#2C4C3B] text-[#FAF8F5]'
                  : 'border border-[#D8D0C4] bg-[#FFFDFB] text-[#5C554E] hover:border-[#1C1917]'
              }`}
            >
              {status === 'want'
                ? 'Want to Read'
                : status === 'reading'
                ? 'Reading'
                : 'Read'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8A8177] mb-1">
          {book.genre} · {book.year}
        </p>
        <h2 className="font-serif text-[34px] font-medium leading-[1.08] text-[#1C1917]">
          {book.title}
        </h2>
        <p className="mt-1 text-[14px] text-[#5C554E]">by {book.author}</p>

        <div className="mt-3 flex items-center gap-4 text-[12px] text-[#6B6259]">
          <StarRating value={book.rating} size={13} showValue />
          <span>{book.reviewCount} reviews</span>
          <span>{book.pages} pages</span>
        </div>

        <blockquote className="mt-5 border-l-[1.5px] border-[#C8B088] pl-3.5 font-editorial italic text-[17px] leading-[1.45] text-[#2B2623]">
          “{book.excerpt}”
        </blockquote>

        <p className="mt-4 text-[13.5px] leading-[1.68] text-[#453F3A]">
          {book.synopsis}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {book.moods.map((m) => (
            <span
              key={m}
              className="rounded-full bg-[#EFEAE1] px-2.5 py-0.5 text-[10.5px] text-[#5C554E]"
            >
              {m}
            </span>
          ))}
          <span className="rounded-full border border-[#DDD5C9] px-2.5 py-0.5 text-[10.5px] text-[#5C554E]">
            {book.pace}
          </span>
        </div>

        <div className="mt-6 rounded-xl border border-[#E4DDD2] bg-[#FFFDFB] p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#8A8177]">
              Community Exchange
            </p>
            <p className="text-[13px] font-medium text-[#1C1917] mt-0.5">
              {matchingListings.length > 0
                ? `${matchingListings.length} ${matchingListings.length === 1 ? 'copy' : 'copies'} available to buy, trade, or receive`
                : 'No copies currently listed — check the exchange'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToExchange(book.title);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-2 text-[11.5px] font-medium text-[#FAF8F5] hover:bg-[#2C4C3B] transition-colors cursor-pointer"
          >
            <Repeat2 size={13} />
            Explore
          </button>
        </div>
      </div>
    </div>
  </ModalShell>
);

export const CreatePostModal: React.FC<{
  books: Book[];
  onClose: () => void;
  onSubmit: (payload: {
    bookId: string;
    rating: number;
    quote: string;
    review: string;
    readingContext: string;
    location: string;
    image: string;
  }) => void;
}> = ({ books, onClose, onSubmit }) => {
  const [bookId, setBookId] = useState(books[0]?.id ?? '');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [review, setReview] = useState('');
  const [readingContext, setReadingContext] = useState('Quiet evening · 3 days');
  const [location, setLocation] = useState('Mumbai');
  const [image, setImage] = useState('card:editorial');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!review.trim()) return;
    onSubmit({
      bookId,
      rating,
      quote: quote.trim() || books.find((b) => b.id === bookId)?.excerpt || '',
      review: review.trim(),
      readingContext: readingContext.trim() || 'Recent read',
      location: location.trim() || 'Home library',
      image,
    });
    onClose();
  };

  return (
    <ModalShell onClose={onClose} title="Share a Review" maxWidth="max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[11.5px] font-medium text-[#5C554E] mb-1.5">
            Book Edition
          </label>
          <select
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
            className="w-full rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none"
          >
            {books.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title} — {b.author}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-[#EFEAE1] bg-[#FFFDFB] px-4 py-3">
          <span className="text-[12.5px] font-medium text-[#5C554E]">Your Rating</span>
          <StarRating value={rating} size={20} interactive onChange={setRating} />
        </div>

        <div>
          <label className="block text-[11.5px] font-medium text-[#5C554E] mb-1.5">
            Visual Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'card:editorial', label: 'Cover Flat-lay' },
              { id: 'card:quote', label: 'Noir Quote' },
              { id: '/images/moment-stack.jpg', label: 'Linen Stack' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setImage(opt.id)}
                className={`rounded-lg border px-2 py-2 text-[11px] font-medium cursor-pointer ${
                  image === opt.id
                    ? 'border-[#2C4C3B] bg-[#EBF0EC] text-[#2C4C3B]'
                    : 'border-[#DDD5C9] bg-[#FFFDFB] text-[#5C554E]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11.5px] font-medium text-[#5C554E] mb-1.5">
            Favorite Quote (optional)
          </label>
          <input
            type="text"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="A sentence you underlined..."
            className="w-full rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] font-editorial italic text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11.5px] font-medium text-[#5C554E] mb-1.5">
            Your Review
          </label>
          <textarea
            required
            rows={3}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="How did this book feel to live inside?"
            className="w-full rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            value={readingContext}
            onChange={(e) => setReadingContext(e.target.value)}
            placeholder="Reading context"
            className="rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2 text-[12.5px] text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none"
          />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2 text-[12.5px] text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[#1C1917] py-3 text-[13px] font-medium text-[#FAF8F5] hover:bg-[#2C4C3B] transition-colors cursor-pointer"
        >
          Publish to Community Journal
        </button>
      </form>
    </ModalShell>
  );
};

export const ListBookModal: React.FC<{
  onClose: () => void;
  onSubmit: (listing: Omit<MarketplaceListing, 'id' | 'sellerId' | 'sellerName' | 'sellerHandle' | 'postedAt' | 'requestedByMe'>) => void;
}> = ({ onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState<Genre>('Literary Fiction');
  const [type, setType] = useState<ExchangeType>('trade');
  const [condition, setCondition] = useState<MarketplaceListing['condition']>('Very Good');
  const [price, setPrice] = useState('14');
  const [tradeFor, setTradeFor] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [shipping, setShipping] = useState(true);
  const [note, setNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;
    onSubmit({
      title: title.trim(),
      author: author.trim(),
      genre,
      type,
      condition,
      price: type === 'buy' || type === 'sell' ? Math.max(1, Number(price) || 10) : null,
      tradeFor: type === 'trade' ? tradeFor.trim() || 'Open to recommendations' : undefined,
      city: city.trim() || 'Local pickup',
      shipping,
      note: note.trim() || 'Kept in a smoke-free home library.',
      cover: COVER_PRESETS[title.length % COVER_PRESETS.length],
    });
    onClose();
  };

  return (
    <ModalShell onClose={onClose} title="List a Book on Exchange" maxWidth="max-w-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {(['buy', 'trade', 'sell', 'donate'] as ExchangeType[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setType(mode)}
              className={`rounded-lg py-2 text-[11.5px] font-medium capitalize transition-colors cursor-pointer ${
                type === mode
                  ? 'bg-[#2C4C3B] text-[#FAF8F5]'
                  : 'bg-[#EFEAE1] text-[#5C554E] hover:text-[#1C1917]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            required
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Book title"
            className="rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none"
          />
          <input
            required
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Author"
            className="rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value as Genre)}
            className="rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917]"
          >
            {GENRES.map((g) => (
              <option key={g.name} value={g.name}>
                {g.name}
              </option>
            ))}
          </select>

          <select
            value={condition}
            onChange={(e) =>
              setCondition(e.target.value as MarketplaceListing['condition'])
            }
            className="rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917]"
          >
            <option value="Fine">Fine</option>
            <option value="Very Good">Very Good</option>
            <option value="Good">Good</option>
            <option value="Annotated Copy">Annotated Copy</option>
          </select>
        </div>

        {(type === 'buy' || type === 'sell') && (
          <input
            type="number"
            min={1}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price (USD)"
            className="w-full rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917]"
          />
        )}

        {type === 'trade' && (
          <input
            type="text"
            value={tradeFor}
            onChange={(e) => setTradeFor(e.target.value)}
            placeholder="What book(s) would you love to swap for?"
            className="w-full rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917]"
          />
        )}

        <div className="flex items-center justify-between gap-3">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City"
            className="flex-1 rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2 text-[13px] text-[#1C1917]"
          />
          <label className="inline-flex items-center gap-2 text-[12px] text-[#5C554E] cursor-pointer">
            <input
              type="checkbox"
              checked={shipping}
              onChange={(e) => setShipping(e.target.checked)}
              className="accent-[#2C4C3B]"
            />
            Ships nationwide
          </label>
        </div>

        <textarea
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Short note about edition, ribbon, or annotations..."
          className="w-full rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917] resize-none"
        />

        <button
          type="submit"
          className="w-full rounded-full bg-[#1C1917] py-3 text-[13px] font-medium text-[#FAF8F5] hover:bg-[#2C4C3B] transition-colors cursor-pointer"
        >
          Publish Listing
        </button>
      </form>
    </ModalShell>
  );
};

export const ExchangeRequestModal: React.FC<{
  listing: MarketplaceListing;
  onClose: () => void;
  onConfirm: (listingId: string) => void;
}> = ({ listing, onClose, onConfirm }) => {
  const [message, setMessage] = useState(
    listing.type === 'trade'
      ? "Hi! I'd love to propose a trade for this edition."
      : listing.type === 'donate'
      ? "Hi! I'd be grateful to give this copy a good home."
      : `Hi! Is "${listing.title}" still available?`
  );

  return (
    <ModalShell
      onClose={onClose}
      title={
        listing.type === 'trade'
          ? 'Propose a Trade'
          : listing.type === 'donate'
          ? 'Request Donation'
          : 'Message Reader'
      }
      maxWidth="max-w-md"
    >
      <div className="flex items-center gap-4 mb-5 rounded-xl bg-[#F3EFE9] p-4">
        <BookCover
          title={listing.title}
          author={listing.author}
          cover={listing.cover}
          size="xs"
        />
        <div>
          <p className="font-serif text-[19px] font-medium text-[#1C1917] leading-tight">
            {listing.title}
          </p>
          <p className="text-[12px] text-[#6B6259]">
            {listing.sellerName} · {listing.city}
          </p>
        </div>
      </div>

      <textarea
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] px-3.5 py-2.5 text-[13px] text-[#1C1917] resize-none mb-4 focus:border-[#2C4C3B] focus:outline-none"
      />

      <button
        type="button"
        onClick={() => {
          onConfirm(listing.id);
          onClose();
        }}
        className="w-full rounded-full bg-[#2C4C3B] py-3 text-[13px] font-medium text-[#FAF8F5] hover:bg-[#1C1917] transition-colors cursor-pointer"
      >
        Send Request to {listing.sellerName.split(' ')[0]}
      </button>
    </ModalShell>
  );
};

export const StoryModal: React.FC<{
  reader: Reader;
  onClose: () => void;
}> = ({ reader, onClose }) => (
  <ModalShell onClose={onClose} maxWidth="max-w-sm">
    <div className="text-center py-2">
      <div
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full font-serif text-[22px] font-medium text-[#FAF8F5] mb-3"
        style={{ backgroundColor: reader.tone }}
      >
        {reader.initials}
      </div>
      <h3 className="font-serif text-[24px] font-medium text-[#1C1917]">
        {reader.name}
      </h3>
      <p className="text-[11.5px] text-[#8A8177]">
        {reader.handle} · {reader.city}
      </p>

      <div className="mt-5 rounded-xl border border-[#E4DDD2] bg-[#FFFDFB] p-5">
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#8A8177] mb-1">
          Currently Reading
        </p>
        <p className="font-serif text-[22px] font-medium text-[#2C4C3B]">
          {reader.currentlyReading}
        </p>
        {reader.note && (
          <p className="mt-3 font-editorial italic text-[16px] text-[#3B3530]">
            “{reader.note}”
          </p>
        )}
      </div>

      <p className="mt-4 text-[12px] text-[#6B6259]">
        {reader.booksThisYear} books logged this year · {reader.followers} readers following
      </p>
    </div>
  </ModalShell>
);

export const QuickSearchModal: React.FC<{
  books: Book[];
  onClose: () => void;
  onOpenBook: (book: Book) => void;
}> = ({ books, onClose, onOpenBook }) => {
  const [query, setQuery] = useState('');
  const matches = books.filter((b) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return `${b.title} ${b.author} ${b.genre} ${b.tags.join(' ')}`
      .toLowerCase()
      .includes(q);
  });

  return (
    <ModalShell onClose={onClose} maxWidth="max-w-lg">
      <div className="relative mb-4">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8177]"
        />
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any book, author, or genre..."
          className="w-full rounded-xl border border-[#DDD5C9] bg-[#FFFDFB] pl-10 pr-4 py-3 text-[14px] text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none"
        />
      </div>

      <div className="max-h-72 overflow-y-auto divide-y divide-[#EFEAE1]">
        {matches.slice(0, 8).map((book) => (
          <button
            key={book.id}
            type="button"
            onClick={() => {
              onClose();
              onOpenBook(book);
            }}
            className="flex w-full items-center gap-3.5 py-3 text-left hover:bg-[#F3EFE9] px-2 rounded-lg transition-colors cursor-pointer"
          >
            <BookCover
              title={book.title}
              author={book.author}
              cover={book.cover}
              size="xs"
            />
            <div className="min-w-0 flex-1">
              <p className="font-serif text-[18px] font-medium text-[#1C1917] leading-tight truncate">
                {book.title}
              </p>
              <p className="text-[11.5px] text-[#6B6259] truncate">
                {book.author} · {book.genre}
              </p>
            </div>
            <StarRating value={book.rating} size={11} showValue />
          </button>
        ))}
        {matches.length === 0 && (
          <p className="py-8 text-center text-[13px] text-[#8A8177]">
            No matching titles in the catalog.
          </p>
        )}
      </div>
    </ModalShell>
  );
};
