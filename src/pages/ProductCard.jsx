import { Link } from "react-router-dom";

function ProductCard({ item }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl dark:bg-gray-900 dark:shadow-gray-900/50">
      <img
        src={item.image}
        alt={item.name}
        className="h-60 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
          {item.name}
        </h3>

        <p className="mt-2 text-lg font-semibold text-gray-600 dark:text-gray-300">
          {item.price.toLocaleString()}원
        </p>

        <Link
          to={`/products/${item.id}`}
          className="mt-4 block rounded-lg bg-black py-3 text-center text-white transition hover:bg-gray-700 dark:bg-white dark:text-black dark:hover:bg-gray-200"
        >
          상세보기
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;