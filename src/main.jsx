import { createRoot } from 'react-dom/client'
import { BrowserRouter,Routes,Route } from 'react-router';
import './index.css'
import Home from "./Views/Home/Home";

const rootElement = createRoot(document.getElementById('root'));
rootElement.render(
  <div className="bg-amber-200">
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  </BrowserRouter>
</div>
)

