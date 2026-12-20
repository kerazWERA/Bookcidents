import React, { useMemo, useState } from 'react';
import {
  Check,
  Gift,
  MapPin,
  Plus,
  Repeat2,
  Search,
  ShoppingBag,
  Tag,
  Truck,
} from 'lucide-react';
import { GENRES } from '../data/seedData';
import type { ExchangeType, Genre, MarketplaceListing } from '../types';
import { BookCover } from './BookCover';

interface ExchangeSectionProps {
  listings: MarketplaceListing[];
  initialSearch: string;
  onClearInitialSearch: () => void;
  onOpenListModal: () => void;
  onOpenRequestModal: (listing: MarketplaceListing) => void;
}

const MODE_META: Record<
  ExchangeType,
  {
    label: string;
    badge: string;
    action: string;
    icon: React.ComponentType<{ size?: number }>;
  }
> = {
  buy: {
    label: 'Buy',
    badge: 'bg-[#EBF0EC] text-[#2C4C3B] border-[#2C4C3B]/20',
    action: 'Buy Edition',
    icon: ShoppingBag,
  },
  trade: {
    label: 'Trade',
    badge: 'bg-[#EBF0F4] text-[#3C5266] border-[#3C5266]/20',
    action: 'Propose Trade',
    icon: Repeat2,
  },
  sell: {
    label: 'Sell',
    badge: 'bg-[#F6ECE9] text-[#9E4A36] border-[#9E4A36]/20',
    action: 'Message Seller',
    icon: Tag,
  },
  donate: {
    label: 'Donate',
    badge: 'bg-[#F5EFE3] text-[#8C6A32] border-[#8C6A32]/20',
    action: 'Claim Donation',
    icon: Gift,
  },
};

export const ExchangeSection: React.FC<ExchangeSectionProps> = ({
  listings,
  initialSearch,
  onClearInitialSearch,
  onOpenListModal,
  onOpenRequestModal,
}) => {
  const [activeType, setActiveType] = useState<ExchangeType | 'all'>('all');
  const [genreFilter, setGenreFilter] = useState<Genre | 'All'>('All');
  const [shippingOnly, setShippingOnly] = useState(false);
  const [search, setSearch] = useState(initialSearch);

  React.useEffect(() => {
    if (initialSearch) {
      setSearch(initialSearch);
      onClearInitialSearch();
    }
  }, [initialSearch, onClearInitialSearch]);

  const counts = useMemo(() => {
    return {
      all: listings.length,
      buy: listings.filter((l) => l.type === 'buy').length,
      trade: listings.filter((l) => l.type === 'trade').length,
      sell: listings.filter((l) => l.type === 'sell').length,
      donate: listings.filter((l) => l.type === 'donate').length,
    };
  }, [listings]);

  const filtered = useMemo(() => {
    return listings.filter((item) => {
      if (activeType !== 'all' && item.type !== activeType) return false;
      if (genreFilter !== 'All' && item.genre !== genreFilter) return false;
      if (shippingOnly && !item.shipping) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${item.title} ${item.author} ${item.sellerName} ${item.city} ${item.genre} ${item.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [listings, activeType, genreFilter, shippingOnly, search]);

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8A8177] mb-2">
            Circular Library
          </p>
          <h1 className="font-serif text-[40px] sm:text-[48px] font-medium leading-[1.06] text-[#1C1917]">
            Buy, Trade, Sell &amp; Donate
          </h1>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5C554E]">
            Keep good editions moving between hands. Pass on a finished novel, swap
            annotated favorites, pick up curated copies, or donate freely to another reader.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenListModal}
          className="inline-flex w-fit shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-[#1C1917] px-5 py-2.5 text-[12.5px] font-medium text-[#FAF8F5] hover:bg-[#2C4C3B] transition-colors cursor-pointer"
        >
          <Plus size={15} />
          List a Book
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="mb-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
        {(['all', 'buy', 'trade', 'sell', 'donate'] as const).map((mode) => {
          const isActive = activeType === mode;
          const label = mode === 'all' ? 'All Listings' : MODE_META[mode].label;
          const count = counts[mode];
          return (
            <button
              key={mode}
              type="button"
              onClick={() => setActiveType(mode)}
              className={`rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                  : 'border-[#E4DDD2] bg-[#FFFDFB] text-[#1C1917] hover:border-[#B8AE9E]'
              }`}
            >
              <p
                className={`text-[10.5px] uppercase tracking-[0.14em] ${
                  isActive ? 'text-[#C8B088]' : 'text-[#8A8177]'
                }`}
              >
                {label}
              </p>
              <p className="mt-1 font-serif text-[26px] font-medium leading-none tabular-nums">
                {count}
              </p>
            </button>
          );
        })}
      </div>

      {/* Search & Secondary Filters */}
      <div className="mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 border-y border-[#E4DDD2] py-4">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value as Genre | 'All')}
            className="rounded-full border border-[#DDD5C9] bg-[#FFFDFB] px-4 py-2 text-[12px] text-[#1C1917] focus:border-[#2C4C3B] focus:outline-none"
          >
            <option value="All">All Genres</option>
            {GENRES.map((g) => (
              <option key={g.name} value={g.name}>
                {g.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShippingOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[12px] transition-colors cursor-pointer ${
              shippingOnly
                ? 'border-[#2C4C3B] bg-[#EBF0EC] text-[#2C4C3B] font-medium'
                : 'border-[#DDD5C9] bg-[#FFFDFB] text-[#5C554E] hover:border-[#1C1917]'
            }`}
          >
            <Truck size={13} />
            Shipping available
          </button>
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
            placeholder="Search title, reader, or city..."
            className="w-full rounded-full border border-[#DDD5C9] bg-[#FFFDFB] pl-9 pr-4 py-2 text-[12.5px] text-[#1C1917] placeholder:text-[#9A9186] focus:border-[#2C4C3B] focus:outline-none"
          />
        </div>
      </div>

      {/* Listings Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8D0C4] bg-[#FFFDFB] p-14 text-center">
          <p className="font-serif text-[26px] text-[#1C1917]">
            No copies listed here just yet.
          </p>
          <p className="mt-2 text-[13px] text-[#6B6259]">
            Clear your search or list a copy from your own shelf.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveType('all');
              setGenreFilter('All');
              setShippingOnly(false);
              setSearch('');
            }}
            className="mt-5 rounded-full border border-[#1C1917] px-5 py-2 text-[12px] font-medium text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF8F5] transition-colors cursor-pointer"
          >
            Show all listings
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((listing) => {
            const meta = MODE_META[listing.type];
            const ModeIcon = meta.icon;
            return (
              <div
                key={listing.id}
                className="flex flex-col rounded-2xl border border-[#E4DDD2] bg-[#FFFDFB] p-5 sm:p-6 transition-all hover:border-[#C2B8A7]"
              >
                <div className="flex gap-5">
                  <BookCover
                    title={listing.title}
                    author={listing.author}
                    cover={listing.cover}
                    size="md"
                    className="shrink-0"
                  />

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${meta.badge}`}
                        >
                          <ModeIcon size={10} />
                          {meta.label}
                        </span>
                        <span className="text-[11px] text-[#8A8177]">
                          {listing.condition}
                        </span>
                      </div>

                      <h3 className="font-serif text-[23px] font-medium leading-tight text-[#1C1917]">
                        {listing.title}
                      </h3>
                      <p className="text-[12.5px] text-[#6B6259]">
                        {listing.author} · <span className="text-[#8A8177]">{listing.genre}</span>
                      </p>
                    </div>

                    <div className="mt-3">
                      {listing.price !== null ? (
                        <p className="font-serif text-[24px] font-semibold text-[#1C1917] leading-none tabular-nums">
                          ${listing.price}
                          <span className="ml-1.5 font-sans text-[11px] font-normal text-[#8A8177]">
                            USD
                          </span>
                        </p>
                      ) : listing.type === 'donate' ? (
                        <p className="font-serif text-[20px] font-medium text-[#8C6A32] leading-none">
                          Free · Community Donation
                        </p>
                      ) : (
                        <p className="text-[12px] text-[#3C5266] leading-snug">
                          <span className="font-medium">Swap for: </span>
                          {listing.tradeFor || 'Open to thoughtful trades'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-[12.5px] leading-[1.6] text-[#453F3A] border-t border-[#F2ECE3] pt-3.5">
                  “{listing.note}”
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#F2ECE3]">
                  <div className="text-[11.5px] text-[#6B6259]">
                    <span className="font-medium text-[#1C1917]">{listing.sellerName}</span>{' '}
                    <span className="text-[#9A9186]">· {listing.postedAt}</span>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#8A8177]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={10} />
                        {listing.city}
                      </span>
                      <span>·</span>
                      <span>{listing.shipping ? 'Ships nationwide' : 'Local pickup'}</span>
                    </div>
                  </div>

                  {listing.requestedByMe ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF0EC] px-4 py-2 text-[11.5px] font-medium text-[#2C4C3B]">
                      <Check size={13} />
                      Request sent
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenRequestModal(listing)}
                      className="rounded-full bg-[#1C1917] px-4 py-2 text-[11.5px] font-medium text-[#FAF8F5] hover:bg-[#2C4C3B] transition-colors cursor-pointer"
                    >
                      {meta.action}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
