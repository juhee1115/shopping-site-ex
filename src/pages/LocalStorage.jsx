import { useState } from "react";

function LocalStorage() {
  const [text, setText] = useState("");
  //   로컬스토리지에 이름 저장하기
  const saveData = () => {
    localStorage.setItem("name", text);
    alert("저장완료");
  };
  const saveData1 = () => {
    localStorage.setItem("name1", text);
    alert("저장완료");
  };
  // 로컬스토리지에 저장된 이름을 가져오기
  const loadData = () => {
    const data = localStorage.getItem("name");
    alert(data);
  };
  //  로컬스토리지 삭제하기
  const removeData = () => {
    localStorage.removeItem("name");
    alert("삭제 완료");
  };
  //   로컬스토리지 전체 삭제
  const clearData = () => {
    localStorage.clear();
    alert("전체 삭제");
  };
  return (
    <>
      <div className="max-w-md mx-auto mt-10 p-5 border rounded-lg">
        <h2 className="text-3xl font-bold mb-5">LocalStorage 공부</h2>
        <input
          type="text"
          placeholder="이름 입력"
          className="border p-2 w-full"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex flex-col gap-3 mt-5">
          <button
            onClick={saveData}
            className="bg-blue-500 text-white p-2 rounded"
          >
            저장하기
          </button>
          <button
            onClick={saveData1}
            className="bg-blue-500 text-white p-2 rounded"
          >
            저장하기1
          </button>
          <button
            onClick={loadData}
            className="bg-green-500 text-white p-2 rounded"
          >
            가져오기
          </button>
          <button
            onClick={removeData}
            className="bg-amber-500 text-white p-2 rounded"
          >
            삭제하기
          </button>
          <button
            onClick={clearData}
            className="bg-red-500 text-white p-2 rounded"
          >
            전체삭제
          </button>
        </div>
      </div>
    </>
  );
}
export default LocalStorage;
