import React from 'react';

interface RatingStarsProps {
  rating: number;
  numReviews: number;
}

const RatingStars: React.FC<RatingStarsProps> = ({ rating, numReviews }) => {
  const stars = Array(5).fill(0).map((_, index) => (
    <span key={index} className={index < rating ? 'filled-star' : 'empty-star'}>
      ★
    </span>
  ));

  return (
    <div className="rating-stars">
      <div className="stars">{stars}</div>
      <span className="num-reviews">({numReviews} reviews)</span>
    </div>
  );
};

export default RatingStars;