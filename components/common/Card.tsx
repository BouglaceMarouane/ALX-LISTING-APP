import React from 'react';
import { CardProps } from '../../interfaces';

const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  price,
  location,
  rating,
  className = '',
  children,
  onClick,
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer ${className}`}
      onClick={handleClick}
    >
      {image && (
        <div className="relative h-48 w-full">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {price && (
            <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-md shadow-sm">
              <span className="text-sm font-semibold text-gray-800">{price}</span>
            </div>
          )}
        </div>
      )}
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
            {title}
          </h3>
          {rating && (
            <div className="flex items-center ml-2">
              <span className="text-yellow-500">★</span>
              <span className="text-sm text-gray-600 ml-1">{rating}</span>
            </div>
          )}
        </div>
        
        {location && (
          <p className="text-sm text-gray-600 mb-2 line-clamp-1">
            📍 {location}
          </p>
        )}
        
        {description && (
          <p className="text-sm text-gray-700 line-clamp-2 mb-3">
            {description}
          </p>
        )}
        
        {children && (
          <div className="mt-3">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
