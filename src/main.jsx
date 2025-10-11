import { createRoot } from 'react-dom/client'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import './index.css'
import Home from "./Views/Home/Home";
import Allcars from "./Views/AllCars";
import Contact from "./Views/Contacts";
import BookingPage from "./Views/BookingPage";
import CarDetail from "./Views/CarDeatail";


const rootElement = createRoot(document.getElementById('root'));
rootElement.render(
  <BrowserRouter>
    <div className="bg-amber-200">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Allcars />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-now" element={<BookingPage />} />
        <Route path="/car-details" element={<CarDetail />} />
      </Routes>
    </div>
  </BrowserRouter>
)

