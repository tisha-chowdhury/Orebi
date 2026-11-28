import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router";

import HomeIndex from "./pages/home/HomeIndex";
import AboutIndex from "./pages/about/AboutIndex";
import ShopIndex from "./pages/shop/ShopIndex";
import CheckoutIndex from "./pages/checkout/CheckoutIndex";
import ContactIndex from "./pages/contact/ContactIndex";
import CraftIndex from "./pages/craft/CraftIndex";
import LoginIndex from "./pages/login/LoginIndex";
import SignupIndex from "./pages/signup/SignupIndex";
import RootLayout from "./components/layouts/RootLayout";
import CustomError from "./components/common/CustomError";


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route index element={<HomeIndex />} />
      <Route path="/about" element={<AboutIndex />} />
      <Route path="/shop" element={<ShopIndex />} />
      <Route path="/checkout" element={<CheckoutIndex />} />
      <Route path="/contact" element={<ContactIndex />} />
      <Route path="/craft" element={<CraftIndex />} />
      <Route path="/login" element={<LoginIndex />} />
      <Route path="/signup" element={<SignupIndex />} />
      <Route path="*" element={<CustomError />} />
    </Route>
  ));


function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
