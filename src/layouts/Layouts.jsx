import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Layouts() {
  return (
    <>
      <div className="min-h-screen bg-white ">
        <Header />
        <main className="max-w-7x1 bg-white mx-auto px-4 py-8">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default Layouts;
