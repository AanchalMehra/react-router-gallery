import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from './Components/Layout'
import { createBrowserRouter } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import About from './Components/Pages/About'
import Home from "./Components/Pages/Home";
import Gallery from "./Components/Pages/Gallery"

import Contact from "./Components/Pages/Contact";
import Terms from './Components/Pages/Terms'
import Cookies from './Components/Pages/Cookies'
import Privacy from './Components/Pages/Privacy'
const router=createBrowserRouter(
  [
    {path:"/",
    element:<Layout/>,
    children:[
      {path:"/", element:<Home/>},
      {path:"/about", element:<About/>},
      {path:"/contact", element:<Contact/>},
      {path:"/gallery", element:<Gallery/>},
      {path:"/privacy", element:<Privacy/>},
      {path:"/cookies", element:<Cookies/>},
      {path:"/terms", element:<Terms/>}
    ]
    }
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
    
  </StrictMode>,
)
