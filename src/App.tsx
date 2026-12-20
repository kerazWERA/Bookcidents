import React, { useEffect, useState } from 'react';
import {
  BOOKS,
  INITIAL_HABITS,
  MARKETPLACE_LISTINGS,
  READERS,
  REVIEW_POSTS,
} from './data/seedData';
import type {
  ActiveSection,
  Book,
  HabitProfile,
  MarketplaceListing,
  Reader,
  ReviewPost,
  ShelfStatus,
} from './types';
import { Navbar } from './components/Navbar';
import { FeedSection } from './components/FeedSection';
import { GenresSection } from './components/GenresSection';
import { HabitsSection } from './components/HabitsSection';
import { CuratorSection } from './components/CuratorSection';
import { ExchangeSection } from './components/ExchangeSection';
import { ProfileSection } from './components/ProfileSection';
import {
  BookDetailModal,
  CreatePostModal,
  ExchangeRequestModal,
  ListBookModal,
  QuickSearchModal,
  StoryModal,
} from './components/Modals';

const STORAGE_KEY = 'bookcidents_state_v1';

interface PersistedState {
  posts: ReviewPost[];
  listings: MarketplaceListing[];
  shelves: Record<string, ShelfStatus>;
  habits: HabitProfile;
}

const DEFAULT_SHELVES: Record<string, ShelfStatus> = {
  'b-salt-clock': 'reading',
  'b-rooms-clocks': 'reading',
  'b-paper-weather': 'read',
  'b-glass-atlas': 'read',
  'b-on-small-hours': 'read',
  'b-white-linen': 'read',
  'b-orbit-glass': 'want',
  'b-ink-orchard': 'want',
  'b-margins': 'want',
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.posts && parsed.listings && parsed.shelves && parsed.habits) {
        return {
          posts: parsed.posts,
          listings: parsed.listings,
          shelves: parsed.shelves,
          habits: parsed.habits,
        };
      }
    }
  } catch {
    // Ignore storage read issues
  }
  return {
    posts: REVIEW_POSTS,
    listings: MARKETPLACE_LISTINGS,
    shelves: DEFAULT_SHELVES,
    habits: INITIAL_HABITS,
  };
}

export function App() {
  const initial = loadInitialState();

  const [activeSection, setActiveSection] = useState<ActiveSection>('feed');
  const [posts, setPosts] = useState<ReviewPost[]>(initial.posts);
  const [listings, setListings] = useState<MarketplaceListing[]>(initial.listings);
  const [shelves, setShelves] = useState<Record<string, ShelfStatus>>(initial.shelves);
  const [habits, setHabits] = useState<HabitProfile>(initial.habits);

  const [exchangeSearchSeed, setExchangeSearchSeed] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedStory, setSelectedStory] = useState<Reader | null>(null);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showListModal, setShowListModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [requestListing, setRequestListing] = useState<MarketplaceListing | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const me = READERS.find((r) => r.id === 'r-me') ?? READERS[0];

  useEffect(() => {
    try {
      const payload: PersistedState = { posts, listings, shelves, habits };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [posts, listings, shelves, habits]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleSelectSection = (section: ActiveSection) => {
    setActiveSection(section);
    window.scrollTo(0, 0);
  };

  const handleToggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
            }
          : p
      )
    );
  };

  const handleToggleSave = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId ? { ...p, savedByMe: !p.savedByMe } : p
      )
    );
    showToast('Updated saved journal posts');
  };

  const handleAddComment = (postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  authorName: me.name,
                  authorHandle: me.handle,
                  text,
                  createdAt: 'Just now',
                },
              ],
            }
          : p
      )
    );
  };

  const handleSetShelf = (bookId: string, next: ShelfStatus) => {
    setShelves((prev) => ({ ...prev, [bookId]: next }));
    const book = BOOKS.find((b) => b.id === bookId);
    if (book && next === 'reading') {
      setHabits((prev) => {
        if (prev.currentlyReading.some((i) => i.bookId === bookId)) return prev;
        return {
          ...prev,
          currentlyReading: [
            { bookId, currentPage: 0, startedAt: 'Today' },
            ...prev.currentlyReading,
          ],
        };
      });
    }
    if (book && next === 'read') {
      setHabits((prev) => ({
        ...prev,
        currentlyReading: prev.currentlyReading.filter((i) => i.bookId !== bookId),
      }));
    }
    if (next === 'want') showToast(`Added "${book?.title}" to Want to Read`);
    else if (next === 'reading') showToast(`Moved "${book?.title}" to Reading`);
    else if (next === 'read') showToast(`Marked "${book?.title}" as Read`);
  };

  const handleUpdateProgress = (bookId: string, newPage: number) => {
    setHabits((prev) => ({
      ...prev,
      currentlyReading: prev.currentlyReading.map((item) =>
        item.bookId === bookId ? { ...item, currentPage: newPage } : item
      ),
    }));
  };

  const handleMarkFinished = (bookId: string) => {
    handleSetShelf(bookId, 'read');
  };

  const handleCreatePost = (payload: {
    bookId: string;
    rating: number;
    quote: string;
    review: string;
    readingContext: string;
    location: string;
    image: string;
  }) => {
    const newPost: ReviewPost = {
      id: `p-${Date.now()}`,
      readerId: me.id,
      bookId: payload.bookId,
      image: payload.image,
      rating: payload.rating,
      quote: payload.quote,
      review: payload.review,
      readingContext: payload.readingContext,
      location: payload.location,
      createdAt: 'Just now',
      likes: 1,
      likedByMe: true,
      savedByMe: false,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setActiveSection('feed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Published your review to the journal');
  };

  const handleCreateListing = (
    payload: Omit<
      MarketplaceListing,
      'id' | 'sellerId' | 'sellerName' | 'sellerHandle' | 'postedAt' | 'requestedByMe'
    >
  ) => {
    const newListing: MarketplaceListing = {
      ...payload,
      id: `m-${Date.now()}`,
      sellerId: me.id,
      sellerName: me.name,
      sellerHandle: me.handle,
      postedAt: 'Just now',
      requestedByMe: false,
    };
    setListings((prev) => [newListing, ...prev]);
    setActiveSection('exchange');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Listed "${payload.title}" for ${payload.type}`);
  };

  const handleConfirmExchangeRequest = (listingId: string) => {
    setListings((prev) =>
      prev.map((l) => (l.id === listingId ? { ...l, requestedByMe: true } : l))
    );
    showToast('Request sent to reader');
  };

  const handleJumpToExchange = (query: string) => {
    setExchangeSearchSeed(query);
    setActiveSection('exchange');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const savedCount = posts.filter((p) => p.savedByMe).length;

  return (
    <div className="min-h-screen paper-surface flex flex-col">
      <Navbar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onOpenCreatePost={() => setShowCreatePost(true)}
        onOpenSearch={() => setShowSearchModal(true)}
        savedCount={savedCount}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 pt-8 pb-28 md:pb-20">
        {activeSection === 'feed' && (
          <FeedSection
            posts={posts}
            readers={READERS}
            books={BOOKS}
            shelves={shelves}
            habits={habits}
            listings={listings}
            onToggleLike={handleToggleLike}
            onToggleSave={handleToggleSave}
            onAddComment={handleAddComment}
            onOpenBook={setSelectedBook}
            onOpenStory={setSelectedStory}
            onCycleShelf={handleSetShelf}
            onSelectSection={handleSelectSection}
            onJumpToExchange={handleJumpToExchange}
            onOpenCreatePost={() => setShowCreatePost(true)}
          />
        )}

        {activeSection === 'genres' && (
          <GenresSection
            books={BOOKS}
            shelves={shelves}
            onOpenBook={setSelectedBook}
            onCycleShelf={handleSetShelf}
          />
        )}

        {activeSection === 'habits' && (
          <HabitsSection
            books={BOOKS}
            shelves={shelves}
            habits={habits}
            onUpdateHabits={setHabits}
            onUpdateProgress={handleUpdateProgress}
            onMarkFinished={handleMarkFinished}
            onOpenBook={setSelectedBook}
            onSelectSection={handleSelectSection}
          />
        )}

        {activeSection === 'curator' && (
          <CuratorSection
            books={BOOKS}
            shelves={shelves}
            habits={habits}
            onOpenBook={setSelectedBook}
            onCycleShelf={handleSetShelf}
            onJumpToExchange={handleJumpToExchange}
          />
        )}

        {activeSection === 'exchange' && (
          <ExchangeSection
            listings={listings}
            initialSearch={exchangeSearchSeed}
            onClearInitialSearch={() => setExchangeSearchSeed('')}
            onOpenListModal={() => setShowListModal(true)}
            onOpenRequestModal={setRequestListing}
          />
        )}

        {activeSection === 'profile' && (
          <ProfileSection
            me={me}
            books={BOOKS}
            posts={posts}
            listings={listings}
            shelves={shelves}
            onOpenBook={setSelectedBook}
            onOpenCreatePost={() => setShowCreatePost(true)}
            onOpenListModal={() => setShowListModal(true)}
          />
        )}
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-[#E4DDD2] bg-[#F3EFE9]/65 pb-20 md:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center sm:text-left">
            <p className="font-serif text-[19px] font-semibold tracking-[0.14em] text-[#1C1917]">
              BOOKCIDENTS
            </p>
            <p className="mt-0.5 text-[11.5px] text-[#6B6259]">
              A quiet social library for readers — reviews, habits, AI curation &amp; book exchange.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-[12px] text-[#5C554E]">
            {(['feed', 'genres', 'habits', 'curator', 'exchange'] as ActiveSection[]).map(
              (sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleSelectSection(sec)}
                  className="capitalize hover:text-[#1C1917] transition-colors cursor-pointer"
                >
                  {sec === 'curator' ? 'AI Curator' : sec}
                </button>
              )
            )}
          </div>
          <p className="text-[11px] text-[#8A8177]">© 2026 BOOKCIDENTS</p>
        </div>
      </footer>

      {/* Modals */}
      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          shelfStatus={shelves[selectedBook.id] ?? 'none'}
          matchingListings={listings.filter(
            (l) =>
              l.bookId === selectedBook.id ||
              l.title.toLowerCase() === selectedBook.title.toLowerCase()
          )}
          onClose={() => setSelectedBook(null)}
          onSetShelf={handleSetShelf}
          onJumpToExchange={handleJumpToExchange}
        />
      )}

      {selectedStory && (
        <StoryModal
          reader={selectedStory}
          onClose={() => setSelectedStory(null)}
        />
      )}

      {showCreatePost && (
        <CreatePostModal
          books={BOOKS}
          onClose={() => setShowCreatePost(false)}
          onSubmit={handleCreatePost}
        />
      )}

      {showListModal && (
        <ListBookModal
          onClose={() => setShowListModal(false)}
          onSubmit={handleCreateListing}
        />
      )}

      {requestListing && (
        <ExchangeRequestModal
          listing={requestListing}
          onClose={() => setRequestListing(null)}
          onConfirm={handleConfirmExchangeRequest}
        />
      )}

      {showSearchModal && (
        <QuickSearchModal
          books={BOOKS}
          onClose={() => setShowSearchModal(false)}
          onOpenBook={setSelectedBook}
        />
      )}

      {/* Quiet Toast */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#1C1917] px-5 py-2.5 text-[12px] font-medium text-[#FAF8F5] shadow-lg animate-fade-in-up">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
