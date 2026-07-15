import ProductCard from "./ProductCard";
import products from "../data/products";

function Product() {
  return (
    <>
      <h1 className="mb-8 text-3xl font-bold ">제품 입니다.</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
}

export default Product;
