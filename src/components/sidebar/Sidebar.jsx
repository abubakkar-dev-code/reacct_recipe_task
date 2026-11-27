import Logo from "../../assets/Navbar/logo/Logo";
import { NavLink } from "react-router-dom";
import { MdSpaceDashboard } from "react-icons/md";
import { GiCook, GiFriedFish, GiMeal } from "react-icons/gi";
import { CgLogIn } from "react-icons/cg";

const Sidebar = ({ isDrawyerOpen, setIsDrawyerOpen }) => {
  const links = [
    { title: "Home", path: "/dashboard", icon: <MdSpaceDashboard /> },
    { title: "Recipes", path: "/hom", icon: <GiMeal /> },
    { title: "Ingredients", path: "/gf", icon: <GiFriedFish /> },
    { title: "Meal Plan", path: "/ere", icon: <GiCook /> },
  ];
  return (
    <div className="flex flex-col gap-3 sm:block sm:gap-0">
      <div className="flex items-center">
        <Logo />
        <p
          className={`text-sm font-semibold sm:text-base ${
            isDrawyerOpen ? "sm:block" : "sm:hidden"
          }`}
        >
          SmartChef
        </p>
      </div>
      <div
        className="flex items-center justify-around sm:mt-10 sm:flex-col sm:items-stretch sm:gap-8"
      >
        {links.map((link) => (
          <div key={link.title}>
            <NavLink
              to={link.path}
              aria-label={link.title}
              className={({ isActive }) =>
                `flex items-center justify-center gap-3 sm:justify-start ${
                  isActive ? "text-orange-600" : "text-black"
                }`
              }
            >
              <span className="hidden text-xl sm:inline-block">{link.icon}</span>
              <p
                className={`text-xs font-medium sm:text-lg ${
                  isDrawyerOpen ? "sm:block" : "sm:hidden"
                }`}
              >
                {link.title}
              </p>
            </NavLink>
          </div>
        ))}
      </div>
      <button
        aria-label={isDrawyerOpen ? "Collapse sidebar" : "Expand sidebar"}
        className="mt-8 hidden items-center gap-3 rounded-lg p-2 text-left text-gray-700 hover:bg-gray-100 sm:flex"
        onClick={() => setIsDrawyerOpen((prev) => !prev)}
        type="button"
      >
        <CgLogIn
          className={`text-2xl transition-transform duration-300 ease-in ${
            isDrawyerOpen ? "rotate-180" : ""
          }`}
        />
        {isDrawyerOpen && <span>Collapse</span>}
      </button>
    </div>
  );
};

export default Sidebar;
