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
  // ===========================
  // 배열 저장
  // 입력창 값
  const [fruit, setFruit] = useState("");
  // 화면에 보여줄 과일 배열
  const [fruitList, setFruitList] = useState([]);
  // 배열로 로컬스토리지에 저장하기
  const saveFruit = () => {
    // localStorage에서 기존 데이터 가져오기
    // getItem()은 문자열을 가져오기 때문에 JSON.parse()로 배열로 변환한다.
    const fruits = JSON.parse(localStorage.getItem("fruits")) || [];
    // console.log(fruits);
    // 배열에 새로운 과일 추가
    fruits.push(fruit);
    // localStorage에 저장
    //JSON.stringify()사용해서 문자열로 바꾼 후 저장한다.
    localStorage.setItem("fruits", JSON.stringify(fruits));
    // 입력창 비우기
    setFruit("");
    // 화면도 바로 업데이트
    setFruitList(fruits);
  };
  // 저장된 과일 가져오기
  const loadFruit = () => {
    // localStorage에서 데이터 가져오기
    const fruits = JSON.parse(localStorage.getItem("fruits")) || [];
    // state에 저장
    setFruitList(fruits);
  };
  // 전체 삭제 버튼
  const deleteAll = () => {
    // localStorage에서 Fruits삭제
    localStorage.removeItem("fruits");
    // 화면 비우기
    setFruitList([]);
  };
  // 개별 삭게
  const deleteFruit = (index) => {
    console.log(index);
    // localStorage에서 배열 가져오기
    const fruits = JSON.parse(localStorage.getItem("fruits")) || [];
    // index 위치의 데이터 1개 삭제
    fruits.splice(index, 1);
    // 다시 localStorage에 저장
    localStorage.setItem("fruits", JSON.stringify(fruits));
    //화면 업데이트
    setFruitList(fruits);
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
      {/* 배열 저장 */}
      <div className="p-10">
        <h2 className="text-3xl font-bold mb-5">
          localStorage 배열 저장 & 가져오기
        </h2>
        {/* 입력창 */}
        <input
          type="text"
          placeholder="과일 입력"
          className="border p-2"
          value={fruit}
          onChange={(e) => {
            // console.log(e.target.value);

            setFruit(e.target.value);
          }}
        />
        {/* 저장버튼 */}
        <button
          onClick={saveFruit}
          className="ml-3 bg-blue-500 text-white px-5 py-2"
        >
          저장
        </button>
        {/* 가져오기 버튼 */}
        <button
          onClick={loadFruit}
          className="ml-3 bg-green-500 text-white px-5 py-2"
        >
          가져오기
        </button>
        {/* 전체 삭제 버튼 */}
        <button
          onClick={deleteAll}
          className="ml-3 bg-red-500 text-white px-5 py-2"
        >
          전체 삭제
        </button>
        {/* 화면 출력 */}
        <h3 className="mt-8 text-xl font-bold">저장된 과일</h3>
        <ul className="mt-3 list-disc ml-5">
          {fruitList.map((item, index) => (
            <li key={index}>
              <span>{item} </span>{" "}
              <button
                onClick={() => deleteFruit(index)}
                className="text-red-500 ml-8"
              >
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
export default LocalStorage;
