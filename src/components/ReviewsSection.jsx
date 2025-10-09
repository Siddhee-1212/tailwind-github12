import ReviewsCard from "./ReviewsCard";
function ReviewsSection() {

  const REVIEWS_CONFIG = [
  {
    name: "John Doe",
    review: "Great service and affordable prices",
    rating: 5,
    avtar: "https://i.pravatar.cc/150?img=1",   // sample avatar
  },
  {
    name: "Jane Smith",
    review: "Wide selection of vehicles to choose from",
    rating: 4,
    avtar: "https://i.pravatar.cc/150?img=2",
  }
];


  return (
    <div className="py-16 bg-gray-50">
      <h2 className="text-center text-4xl text-gray-900 font-bold mb-12">
        What Our Customers Say
      </h2>

      {REVIEWS_CONFIG.map((reviewObj) => {
        const { name, review, rating,avtar } = reviewObj;
        return (
          <ReviewsCard
            key={name}
            name={name}
            review={review}
            rating={rating}
          />
        );
      })}
    </div>
  );
}


export default ReviewsSection;
