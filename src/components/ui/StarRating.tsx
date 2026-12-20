import { Star } from "lucide-react";

export default function StarRating({ rating }: { rating: number }) {
  return (
    <p
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
      className="flex gap-1 text-gold"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={18}
          aria-hidden="true"
          fill={index < rating ? "currentColor" : "none"}
          className={index < rating ? "" : "text-line"}
        />
      ))}
    </p>
  );
}
