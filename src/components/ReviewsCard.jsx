function ReviewsCard({ name, review, rating, avtar }) {
  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md mb-8">

    <img
     src={avtar}
     alt={name} 
     className="w-16 h-16 rounded-full mx-auto mb-4" />

      </div>

  );
}



export default ReviewsCard;
