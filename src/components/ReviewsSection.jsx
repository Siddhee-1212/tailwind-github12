import ReviewsCard from "./ReviewsCard";

function ReviewsSection() {
  const REVIEWS_CONFIG = [
    {
      name: "Joya Doe",
      review: "Great service and affordable prices",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?img=6", // sample avatar
    },
    {
      name: "Jane Smith",
      review: "Wide selection of vehicles to choose from",
      rating: 4,
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  return (
    <div className="py-16 bg-gray-50">
      <h2 className="text-center text-4xl text-gray-900 font-bold mb-12">
        What Our Customers Say
      </h2>

      <div className="flex flex-wrap justify-center">
        {REVIEWS_CONFIG.map(({ name, review, rating, avatar }) => (
          <ReviewsCard
            key={name}
            name={name}
            review={review}
            rating={rating}
            avatar={avatar}   // ✅ FIXED
          />
        ))}
      </div>
    </div>
  );
}

export default ReviewsSection;
