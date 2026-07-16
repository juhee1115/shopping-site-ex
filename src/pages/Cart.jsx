import { useState } from "react";

function Cart() {
  // const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || [],
  );
  // console.log(cart);

  // 총금액
  // reduce()느 배열의 모든 값을 하나로 만들어 주는 메서드이다.
  // sum : 지금까지 더한 금액
  // item : 현재 상품
  // 0 : 초기값
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
  // 개별삭제
  const deleteCart = (index) => {
    // 기존 배열을 복사한다.
    const newCart = [...cart];
    console.log(newCart);
    // index위치의 상품 1개 삭제
    newCart.splice(index, 1);
    // localStorage에 다시 저장
    localStorage.setItem("cart", JSON.stringify(newCart));
    // 화면 업데이트
    setCart(newCart);
  };
  // 전체 삭제
  const deleteAll = () => {
    localStorage.removeItem("cart");
    // 화면도 비우기
    setCart([]);
    alert("장바구니를 모두 삭제했습니다.");
  };
  return (
    <>
      <div className="max-w-6xl mx-auto py-20 dark:text-white">
        <h2 className="text-4xl font-bold">장바구니</h2>
        {cart.length === 0 ? (
          <p className="text-center mt-5">장바구니가 비어 있습니다.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex gap-5 items-center border-b py-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 rounded"
                />

                <div>
                  <h3 className="text-xl font-bold">{item.name}</h3>
                  <p>{item.price.toLocaleString()}원</p>
                </div>
                {/* // 개별 삭제 버튼 */}
                <button
                  onClick={() => deleteCart(index)}
                  className="bg-red-500 text-white px-5 py-2 rounded"
                >
                  삭제
                </button>
              </div>
            ))}
            {/* 총 금액 */}
            <h3 className="text-3xl font-bold mt-10">
              총 금액 : {totalPrice.toLocaleString()} 원{" "}
            </h3>
            {/* 전체 삭제 */}
            <button
              onClick={deleteAll}
              className="mt-5 bg-black text-white px-6 py-3 rounded"
            >
              전체 삭제
            </button>
          </>
        )}
      </div>
    </>
  );
}
export default Cart;
