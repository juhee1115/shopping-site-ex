import { Link, useNavigate, useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(id));

  console.log(product);

  // 상품이 없을 경우
  if (!product) {
    return (
      <h2 className="text-center mt-20 text-2xl font-bold">
        상품이 없습니다.
      </h2>
    );
  }

 const addCart = () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  console.log("cart:", cart);
  console.log("localStorage:", localStorage.getItem("cart"));

  navigate("/cart");
};
  return (
    <section className="max-w-6xl mx-auto px-5 py-10">
      <Link to="/products" className="text-blue-500 hover:underline">
        ← 상품목록
      </Link>

      <div className="grid md:grid-cols-2 gap-10 mt-8">
        {/* 상품 이미지 */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-xl shadow"
          />
        </div>

        {/* 상품 정보 */}
        <div>
          <span className="text-sm text-gray-500">
            {product.category}
          </span>

          <h2 className="text-4xl font-bold mt-3">
            {product.name}
          </h2>

          <p className="text-yellow-500 mt-2">
            ⭐ {product.rating}
          </p>

          <p className="text-3xl text-red-500 font-bold mt-4">
            {product.price.toLocaleString()}원
          </p>

          <hr className="my-6" />

          <p className="mt-2 text-lg">
            <strong>브랜드 :</strong> {product.brand}
          </p>

          <p className="mt-2 text-lg">
            <strong>색상 :</strong> {product.color}
          </p>

          <p className="mt-2 text-lg">
            <strong>사이즈 :</strong> {product.size.join(", ")}
          </p>

          <p className="mt-2 text-lg">
            <strong>재고 :</strong> {product.stock}개
          </p>

          <hr className="my-6" />

          <h3 className="font-bold text-xl">상품 설명</h3>

          <p className="text-gray-600 mt-3 leading-7">
            {product.description}
          </p>

          <button
            onClick={addCart}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg mt-10"
          >
            장바구니 담기
          </button>
          
        </div>
      </div>
    </section>
    
  );
}

export default ProductDetail;