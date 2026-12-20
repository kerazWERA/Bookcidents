import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number;
  size?: number;
  interactive?: boolean;
  onChange?: (val: number) => void;
  showValue?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  value,
  size = 13,
  interactive = false,
  onChange,
  showValue = false,
}) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="inline-flex items-center gap-0.5">
      {stars.map((star) => {
        const filled = star <= Math.round(value);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(star)}
            className={`${
              interactive
                ? 'cursor-pointer hover:scale-110 transition-transform'
                : 'cursor-default'
            } focus:outline-none`}
            aria-label={interactive ? `Rate ${star} stars` : undefined}
          >
            <Star
              size={size}
              className={
                filled
                  ? 'fill-[#9E783A] text-[#9E783A]'
                  : 'fill-transparent text-[#D1C8B9]'
              }
              strokeWidth={1.6}
            />
          </button>
        );
      })}
      {showValue && (
        <span className="ml-1.5 text-[11px] font-medium tabular-nums text-[#5C554E]">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
};
