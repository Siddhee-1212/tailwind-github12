import React from "react";


function CarCard({
    id,
    name,
    description,
    rentalPrice,
    rating,
    category,
    imageUrl
}) {
    return (
        <div className="bg-white w-[350px] m-4 px-4 py-6 rounded-md shadow-md flex flex-col items-center">
            <img src={imageUrl} alt={name} className="h-40 w-full object-cover rounded mb-4" />
            <h3 className="text-xl font-bold mb-2">{name}</h3>
            <p className="text-gray-600 mb-2">{description}</p>
            <div className="flex justify-between w-full mb-2">
                <span className="font-semibold">{rentalPrice}</span>
                <span className="text-yellow-500">★ {rating}</span>
            </div>
            <span className="text-sm text-gray-500 mb-2">Category: {category}</span>
        </div>
    );
}

export default CarCard;
