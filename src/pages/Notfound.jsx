import { useNavigate } from "react-router-dom";

function Notfound() {
  const navigate = useNavigate();

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-8xl font-extrabold text-red-500">404</h1>

      <h2 className="mt-4 text-3xl font-bold text-gray-800">
        페이지를 찾을 수 없습니다.
      </h2>

      <p className="mt-3 text-center text-gray-500">
        요청하신 페이지가 존재하지 않거나
        <br />
        이동 또는 삭제되었습니다.
      </p>

      <button
        onClick={() => navigate("/")}
        className="mt-8 rounded-lg bg-black px-6 py-3 text-white transition hover:bg-gray-800"
      >
        홈으로 돌아가기
      </button>
    </section>
  );
}

export default Notfound;