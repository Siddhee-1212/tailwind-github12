import { createRoot } from 'react-dom/client'
import { BrowserRouter,Routes,Route } from 'react-router';
import './index.css'
import Home from "./Views/Home/Home";
import AllCars from "./Views/AllCars/AllCars";
import Contact from "./Views/Contact/Contact";
import BookingPage from "./Views/BookingPage/BookingPage";
import CarDetail from "./Views/CarDetail/CarDetail";


const rootElement = createRoot(document.getElementById('root'));
rootElement.render(
  <div className="bg-amber-200">
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<AllCars />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/book-now" element={<BookingPage />} />
      <Route path="/car-details" element={<CarDetail />} />

    </Routes>
  </BrowserRouter>
</div>
)

