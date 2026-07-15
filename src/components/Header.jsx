import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const [dark, setDark] = useState(false);

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
    setDark((prev) => !prev);
  };

  return (
    <header className="bg-blue-200 dark:bg-gray-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <h1 className="text-2xl font-bold dark:text-white">SHOP</h1>

        <nav className="space-x-4">
          <Link to="/" className="text-2xl dark:text-white">
            Home
          </Link>{" "}
          |
          <Link to="/product" className="text-2xl dark:text-white">
            Product
          </Link>{" "}
          |
          <Link to="/cart" className="text-2xl dark:text-white">
            Cart
          </Link>{" "}
          |
          <Link to="/localstorage" className="text-2xl dark:text-white">
            LocalStorage
          </Link>
        </nav>

        <button
          onClick={toggleDark}
          className="rounded border bg-white px-4 py-2 text-blue-500 transition hover:bg-gray-100 dark:bg-black dark:text-white"
        >
          {dark ? "☀️ 라이트모드" : "🌙 다크모드"}
        </button>
      </div>
    </header>
  );
}

export default Header;
