import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo / Brand */}
        <Link to="/" className="text-white font-bold text-xl">
          MyWebsite
        </Link>

        {/* Navigation Links */}
        <div className="space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-white hover:text-yellow-300 ${
                isActive ? "underline font-semibold" : ""
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/team"
            className={({ isActive }) =>
              `text-white hover:text-yellow-300 ${
                isActive ? "underline font-semibold" : ""
              }`
            }
          >
            Team
          </NavLink>

          <NavLink
            to="/books"
            className={({ isActive }) =>
              `text-white hover:text-yellow-300 ${
                isActive ? "underline font-semibold" : ""
              }`
            }
          >
            Books
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `text-white hover:text-yellow-300 ${
                isActive ? "underline font-semibold" : ""
              }`
            }
          >
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
