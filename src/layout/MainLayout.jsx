import { useState } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "../components/header/NavBar";
import Sidebar from "../components/sidebar/Sidebar";

const MainLayout = () => {
  const [isDrawyerOpen, setIsDrawyerOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col sm:flex-row">
      <aside
        className={`w-full shrink-0 border-b border-gray-300 p-3 transition-all duration-300 ease-in-out sm:min-h-screen sm:border-b-0 sm:border-r sm:p-4 ${
          isDrawyerOpen ? "sm:w-56" : "sm:w-20"
        }`}
      >
        <Sidebar
          isDrawyerOpen={isDrawyerOpen}
          setIsDrawyerOpen={setIsDrawyerOpen}
        />
      </aside>
      <div className="min-w-0 flex-1">
        <header>
          <NavBar />
        </header>
        <main className="mt-4 sm:mt-8">
          <Outlet />
        </main>
        {/* <footer>Footer</footer> */}
      </div>
    </div>
  );
};

export default MainLayout;
