import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import About from './Components/About.jsx'
import Cart from './Components/Cart.jsx'
import Contact from './Components/Contact.jsx'
import Home from './Components/Home.jsx'
import Login from './Components/Login.jsx'
import ErrorPage from './Components/ErrorPage.jsx';
import ProductDetail from './Components/ProductDetail.jsx';
import { CartProvider } from './store/cart-content.jsx';


const routeDefinitions = createRoutesFromElements(
  <Route path="/" element={<App />} errorElement={<ErrorPage />}>
    <Route index element={<Home />} />
    <Route path="/home" element={<Home />}  />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} errorElement={<ErrorPage />}/>
    <Route path="/login" element={<Login />} errorElement={<ErrorPage />}/>
    <Route path="/cart" element={<Cart />} />
    <Route path="/product/:productId" element={<ProductDetail/>}/>
    
  </Route>
);

const appRouter = createBrowserRouter(routeDefinitions);



createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <CartProvider >
    <RouterProvider router={appRouter} />
    </CartProvider>
    
  </StrictMode>,
)
