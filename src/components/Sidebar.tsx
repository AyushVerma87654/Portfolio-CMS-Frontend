import { NavLink } from "react-router-dom";

const navItems = [
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Projects", path: "/projects" },
  { label: "Blogs", path: "/blogs" },
  { label: "Experience", path: "/experience" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Services", path: "/services" },
  { label: "Media", path: "/media" },
];

const Sidebar = () => {
  return (
    <nav className="p-4 space-y-2">
      <h1 className="text-xl font-semibold mb-4">CMS Panel</h1>

      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `block rounded px-3 py-2 text-sm font-medium ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
};

export default Sidebar;
