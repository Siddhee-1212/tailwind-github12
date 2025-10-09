import Navbar from "../../components/Navbar";
import imgBike from "../../assets/bike.png";
import FeaturesSection from "../../components/FeaturesSection";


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
          Explore a city like never before with our bicycle rental service.
          Whether you are a local or a tourist, we offer a wide range of bicycles
          to suit your needs.
        </p>
      </div>
      < FeaturesSection/>
    </div>

  );
}

export default Home;
