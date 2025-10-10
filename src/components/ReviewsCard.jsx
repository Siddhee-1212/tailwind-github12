function ReviewsCard({ name, review, rating, avatar }) {
  return (
    <div className="bg-white m-4 px-6 py-2 rounded-md flex">
      <img
        src={avatar}   // ✅ corrected prop
        alt={name}
        className="w-16 h-16 rounded-full mx-auto mb-4"
      />
      <div className="ml-4">
        <h3 className="text-lg font-semibold">{name}</h3>   {/* ✅ show name */}
        <p className="text-yellow-600 font-bold">Rating: {rating}</p> {/* ✅ shows 4 or 5 */}
        <p className="text-gray-600">{review}</p>
      </div>
    </div>
  );
}

export default ReviewsCard;
