import Navbar from "../../components/Navbar";
import imgBike from "../../assets/bike.png";
import FeaturesSection from "../../components/FeaturesSection";
import  ReviewsSection from "../../components/ReviewsSection";


function Home() {
  return (
    <div className="min-h-screen bg-[#F8F6FA]">
      <Navbar className="bg-[#4B3B47] text-white" />

      <div className="mt-10">
        <img
          src={imgBike}
          alt="bike"
          className="h-[400px] block mx-auto"
        />

        <h1 className="text-center text-4xl font-bold my-6 text-gray-900">
          Rent a Car with{" "}
          <span className="bg-[#A46BC3] px-4 py-1 rounded-md text-white">
            Ease
          </span>{" "}
          and{" "}
          <span className="bg-[#E89BB8] px-4 py-1 rounded-md text-white">
            convenience!
          </span>
        </h1>

        <p className="text-center text-2xl text-gray-700 max-w-3xl mx-auto">
          Experience the freedom of the open road with our reliable and
          affordable car rental services. Whether you're planning a weekend getaway
          or need a vehicle for business, we've got you covered.
        </p>

        <button className="mt-6 bg-[#A46BC3] text-white px-6 py-3 rounded-md hover:bg-[#8e54a1] block mx-auto">Explore Cars🚗</button>
      </div>
      < FeaturesSection/>
      < ReviewsSection/>
    </div>

  );
}

export default Home;
