import { faStar, faStarHalfAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';

const Rating = ({ rating }) => {
    const safeRating = Number.isFinite(rating) ? rating : 0;

    return (
        <div className="book__ratings">
            {
                Array.from({ length: Math.floor(safeRating) }).map((_, index) => (
                    <FontAwesomeIcon icon={faStar} key={index} />
                ))
            }
            {
                !Number.isInteger(safeRating) && safeRating > 0 && (
                    <FontAwesomeIcon icon={faStarHalfAlt} />
                )
            }
        </div>
    );
};

export default Rating;