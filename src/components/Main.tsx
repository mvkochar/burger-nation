import { Route, Routes } from "react-router-dom"
import { Home, Menu, Offers } from "../pages"

const Main = () => {
  return (
    <Routes>
        <Route
            path="/"
            element={<Home/>}
        />
        <Route
          path="menu"
          element={<Menu/>}
        />
        <Route
          path="offers"
          element={<Offers/>}
        />
    </Routes>
  )
}

export default Main