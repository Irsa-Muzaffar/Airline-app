import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
import  { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Flight from './Pages/Flight';
// import Buses from './Pages/Buses';
import AboutUs from './Pages/AboutUs';
import Visas from './Pages/Visas';
import UmarahJourney from './Pages/UmarahJourney';
import UAE from './Pages/UAE';
import Baku from './Pages/baku';
import Form from './Pages/Form';
import Contect from './Pages/contect';
import Euorope from './Pages/Euorope';
import Canada from './Pages/canada';
import America from './Pages/America';
import Africa from './Pages/Africa';
import Asia from './Pages/Asia';
import Newzealand from './Pages/newzealand';
import OriginalFlight from './Pages/OriginalFlight';

const root = ReactDOM.createRoot(document.getElementById('root'));

const all=createBrowserRouter(
  [
    {
      path:'/',
      element: <Flight/>
    },
   
    {
       path:'about',
       element:<AboutUs/>
    },
    {
      path:'visas',
      element: <Visas/>
    },
    {
      path:'umarahjourney',
      element:<UmarahJourney/>
    },
      {
      path:'UAE',
      element:<UAE/>
    },
       {
      path:'baku',
      element:<Baku/>
    },
       {
      path:'Form',
      element:<Form/>
    },
     {
      path:'contect',
      element:<Contect/>
    },
    {
      path:'Euorope',
      element:<Euorope/> 
    },
    {
      path:'canada',
      element:<Canada/> 
    },
    {
      path:'America',
      element:<America/> 
    },
    {
      path:'Africa',
      element:<Africa/> 
    },
    {
      path:'Asia',
      element:<Asia/> 
    },
    {
      path:'newzealand',
      element:<Newzealand/> 
    },
      {
      path:'Flight',
      element:<OriginalFlight/> 
    },


    
  ]
)
root.render(
  <React.StrictMode>
  <RouterProvider router={all}>

  </RouterProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
