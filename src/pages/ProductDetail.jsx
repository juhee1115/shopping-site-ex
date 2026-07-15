import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  console.log(product);

  return (
    <>
      <div className="max-w-5xl mx-auto py-20">
        <img src={product.image} alt={product.name} className="rounded-xl" />

        <h2 className="text-4xl font-bold mt-8">{product.name}</h2>

        <p className="text-2xl text-red-500 mt-4">
          {product.price.toLocaleString()}원
        </p>
      </div>
    </>
  );
}

export default ProductDetail;
