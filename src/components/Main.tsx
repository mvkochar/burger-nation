import { Route, Routes } from "react-router-dom"
import { About, Contact, Franchise, Home, Menu, Offers } from "../pages"

const Main = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />
      <Route
        path="menu"
        element={<Menu />}
      />
      <Route
        path="offers"
        element={<Offers />}
      />
      <Route
        path="about"
        element={<About />}
      />
      <Route
        path="franchise"
        element={<Franchise/>}
      />
      <Route
        path="contact"
        element={<Contact/>}
      />
    </Routes>
  )
}

export default Main