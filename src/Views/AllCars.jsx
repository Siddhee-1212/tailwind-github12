
import React from "react";
import Navbar from "./../components/Navbar";
import imgCitydriver from "../assets/citydriver.png";
import CARS_CONFIG from "../components/Cars";
function Allcars() {
    return (
        <div>
            <Navbar />
            
    <img src={imgCitydriver} 
        alt="Explore Cars"
        className="w-full h-[200px] md:h-[300px] object-contain my-4" />
    <h2 className="text-center text-4xl font-bold text-gray-500  ">
        Your adventure begins here!</h2>

        <p className="text-center text-lg md:text-xl px-4 md:px-8 mt-4">
            Explore our wide range of vehicles and find the perfect one for your next trip.
            Our fleet includes everything from compact cars to spacious SUVs, all well-maintained and ready for your journey.
            Browse through our selection, compare features, and book your car with ease.
        </p>

        <div className="flex flex-wrap justify-center ">{CARS_CONFIG.map((carData) =>{
            const {id,name,description,rentalPrice,rating,category,imageUrl} = carData;
            return <CarCard
                key={id}
                id={id}
                name={name}
                description={description}
                rentalPrice={rentalPrice}
                rating={rating}
                category={category}
                imageUrl={imageUrl}
            />;
        })}
        </div>

    </div>
    );
}

export default Allcars;