function Home() {
  return (
    <>
      <section className="flex min-h-[500px] items-center justify-center bg-gradient-to-r from-gray-900 to-gray-700 px-6 text-white dark:bg-black dark:bg-none">
        <div className="text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-gray-300 dark:text-gray-400">
            New Collection
          </p>

          <h2 className="mb-5 text-5xl font-bold text-white">
            Summer Sale
          </h2>

          <p className="mb-8 text-3xl font-semibold text-yellow-300">
            최대 50% 할인
          </p>

          <button className="rounded-full bg-white px-8 py-3 font-semibold text-black transition hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700">
            쇼핑하기
          </button>
        </div>
      </section>
    </>
  );
}

export default Home;