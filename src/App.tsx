import NavBar from "./components/NavBar"
import CartPage from "./pages/CartPage"
import PageNotFound from "./pages/PageNotFound"
import ProductDetailsPage from "./pages/ProductDetailsPage"
import { BrowserRouter, Outlet, Route, Routes } from "react-router"
import ProductsPage from "./pages/ProductsPage"
import { useContext } from "react"
import appContext from "./context/createContext"

const Layout = () => {
  const themeContext = useContext(appContext)
  if (!themeContext) {
    throw new Error("Theme is not associated with context.")
  }
  const { isTheme } = themeContext
  return (
    <>
      <NavBar />
      <div
        className={`flex min-h-dvh w-full ${isTheme ? `bg-black text-white` : `bg-accent`}`}>
        <Outlet />
      </div>
    </>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
