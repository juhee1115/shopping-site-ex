function Footer() {
  return (
    <footer className="bg-zinc-900 text-gray-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-12 md:flex-row">
        {/* Logo */}
        <div>
          <h2 className="text-3xl font-extrabold tracking-widest text-white">
            SHOP
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Simple shopping, better lifestyle.
          </p>
        </div>

        {/* Menu */}
        <div className="flex gap-8 text-sm">
          <a href="#" className="transition hover:text-white">
            Home
          </a>
          <a href="#" className="transition hover:text-white">
            Products
          </a>
          <a href="#" className="transition hover:text-white">
            Cart
          </a>
          <a href="#" className="transition hover:text-white">
            Contact
          </a>
        </div>
      </div>

      <div className="border-t border-zinc-700">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-gray-500 md:flex-row">
          <p>© 2026 SHOP. All Rights Reserved.</p>

          <div className="flex gap-4">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;