import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
    rating: number;
    onRatingChange?: (rating: number) => void;
    readonly?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

const StarRating: React.FC<StarRatingProps> = ({
    rating,
    onRatingChange,
    readonly = false,
    size = 'md',
}) => {
    const [hoverRating, setHoverRating] = React.useState(0);

    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8',
    };

    const handleClick = (value: number) => {
        if (!readonly && onRatingChange) {
            onRatingChange(value);
        }
    };

    const displayRating = hoverRating || rating;

    return (
        <div className="star-rating">
            {[1, 2, 3, 4, 5].map((value) => (
                <Star
                    key={value}
                    className={`${sizeClasses[size]} transition-all duration-200 ${!readonly ? 'cursor-pointer hover:scale-110' : ''
                        } ${value <= displayRating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300 dark:text-gray-600'
                        }`}
                    onMouseEnter={() => !readonly && setHoverRating(value)}
                    onMouseLeave={() => !readonly && setHoverRating(0)}
                    onClick={() => handleClick(value)}
                />
            ))}
        </div>
    );
};

export default StarRating;
