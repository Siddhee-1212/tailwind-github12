import { createRoot } from 'react-dom/client'
import { BrowserRouter,Routes,Route } from 'react-router';
import './index.css'
import Home from "./Views/Home/Home";

const rootElement = createRoot(document.getElementById('root'));
rootElement.render(


  <div className="bg-orange-400  h-[300px] flex justify-between items-center">
    <div className='bg-black text-white p-4 m-4 h-[100px]'>Child A</div>
    <div className='bg-black text-white p-4 m-4 h-[100px]'>Child B</div>
    <div className='bg-black text-white p-4 m-4 h-[100px]'>Child C</div>
    <div className='bg-black text-white p-4 m-4 h-[100px]'>Child D</div>

</div>
)

