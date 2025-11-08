"use client";

import React from "react";
import { Eye, Flag } from "lucide-react";

// Types
interface Review {
  id: string;
  driverName: string;
  reviewText: string;
  rating: number;
  date: string;
  isFlagged?: boolean;
}

// Star Rating Component
const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${
            star <= rating ? "fill-yellow-400" : "fill-gray-300"
          }`}
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
        </svg>
      ))}
    </div>
  );
};

// Review Row Component
const ReviewRow: React.FC<{
  review: Review;
  onView: (id: string) => void;
  onFlag: (id: string) => void;
}> = ({ review, onView, onFlag }) => {
  const rowBgClass = review.isFlagged ? "bg-red-50" : "bg-white hover:bg-gray-50";

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-[160px_minmax(200px,1fr)_160px_120px_160px] gap-4 px-8 py-3 border-b border-gray-100 items-center transition-colors ${rowBgClass}`}
    >
      {/* Driver Name */}
      <div className="text-gray-800 text-[15px] font-medium truncate">
        {review.driverName}
      </div>

      {/* Review Text */}
      <div className="text-gray-600 text-[15px] truncate">
        {review.reviewText}
      </div>

      {/* Rating */}
      <div className="flex justify-start">
        <StarRating rating={review.rating} />
      </div>

      {/* Date */}
      <div className="text-gray-700 text-[15px]">{review.date}</div>

      {/* Actions */}
      <div className="flex gap-4 items-center">
        <button
          onClick={() => onView(review.id)}
          className="flex items-center gap-1 text-[#0C264A] bg-[#FFFFFF] p-1 hover:text-[#1a3866] transition-colors"
          aria-label="View review"
        >
          <Eye className="w-4 h-4" />
          <span className="text-sm font-medium">View</span>
        </button>

        {review.isFlagged && (
          <button
            onClick={() => onFlag(review.id)}
            className="flex items-center gap-1 text-red-500 bg-[#FFFFFF] p-1 hover:text-red-600 transition-colors"
            aria-label="Flag review"
          >
            <Flag className="w-4 h-4 fill-red-500" />
            <span className="text-sm font-medium">Flag</span>
          </button>
        )}
      </div>
    </div>
  );
};

// Main Component
export default function RecentRiderReviews() {
  const reviews: Review[] = [
    {
      id: "1",
      driverName: "John Smith",
      reviewText: "Very polite and professi....",
      rating: 5,
      date: "23/05/2025",
    },
    {
      id: "2",
      driverName: "Udoh Daniel",
      reviewText: "Driver was very rude an...",
      rating: 2,
      date: "21/05/2025",
      isFlagged: true,
    },
    {
      id: "3",
      driverName: "Patience Luke",
      reviewText: "Very polite and professi....",
      rating: 5,
      date: "23/05/2025",
    },
    {
      id: "4",
      driverName: "Jane Heleen",
      reviewText: "Very polite and professi....",
      rating: 5,
      date: "23/05/2025",
    },
    {
      id: "5",
      driverName: "Kenny Smith",
      reviewText: "Driver was very rude an...",
      rating: 2,
      date: "21/05/2025",
      isFlagged: true,
    },
  ];

  const handleView = (id: string) => alert(`Viewing review ${id}`);
  const handleFlag = (id: string) => alert(`Flagging review ${id}`);
  const handleViewAll = () => alert("Viewing all reviews");

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-8 py-5 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Rider Reviews
          </h2>
          <button
            onClick={handleViewAll}
            className="bg-[#EAF4FF] text-[#0C264A] text-sm font-medium px-5 py-2 rounded-full hover:bg-[#d7ebff] transition-all"
          >
            View All
          </button>
        </div>

        {/* Table Header */}
        <div className="hidden md:grid md:grid-cols-[160px_minmax(200px,1fr)_160px_120px_160px] gap-4 px-8 py-3 bg-white border-b border-gray-200">
          <div className="text-sm font-semibold text-gray-700">Driver</div>
          <div className="text-sm font-semibold text-gray-700">Review</div>
          <div className="text-sm font-semibold text-gray-700">Rating</div>
          <div className="text-sm font-semibold text-gray-700">Date</div>
          <div className="text-sm font-semibold text-gray-700">Action</div>
        </div>

        {/* Reviews List */}
        <div>
          {reviews.map((review) => (
            <ReviewRow
              key={review.id}
              review={review}
              onView={handleView}
              onFlag={handleFlag}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
