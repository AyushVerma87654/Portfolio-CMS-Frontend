import type { FC } from "react";
import { NavLink } from "react-router-dom";

interface NavBarProps {}

const NavBar: FC<NavBarProps> = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto h-24 px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2 sm:gap-6">
        <NavLink to="/" className="text-2xl font-bold text-gray-900">
          Ayush Verma
        </NavLink>

        <div className="flex items-center gap-8 font-semibold">
          <NavLink
            to="/blogs"
            className={({ isActive }) =>
              `${
                isActive
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-gray-900 transition-colors duration-200"
              }`
            }
          >
            Blogs
          </NavLink>

          <NavLink
            to="/testimonials"
            className={({ isActive }) =>
              `${
                isActive
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-gray-900 transition-colors duration-200"
              }`
            }
          >
            Testimonials
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) =>
              `${
                isActive
                  ? "text-blue-600"
                  : "text-gray-600 hover:text-gray-900 transition-colors duration-200"
              }`
            }
          >
            Services
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
