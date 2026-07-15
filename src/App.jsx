import { Routes, Route } from "react-router-dom";
import Layouts from "./layouts/Layouts";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Product from "./pages/Product";
import Notfound from "./pages/Notfound";
import ProductDetail from "./pages/ProductDetail";
import Localstorage from "./pages/Localstorage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layouts />}>
        <Route index element={<Home />} />
        <Route path="cart" element={<Cart />} />
        <Route path="product" element={<Product />} />

        {/* LocalStorage 페이지 */}
        <Route path="localstorage" element={<Localstorage />} />

        {/* 상세페이지 */}
        <Route path="products/:id" element={<ProductDetail />} />

        {/* 404페이지 */}
        <Route path="*" element={<Notfound />} />
      </Route>
    </Routes>
  );
}

export default App;