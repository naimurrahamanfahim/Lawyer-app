import { NavLink } from "react-router-dom";

export const Navbar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-500 font-semibold border-b-2 border-blue-500 pb-1"
      : "hover:text-blue-400";

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50 ">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">⚖️ Lawyer App</h1>

        {/* Menu */}
        <div className="flex gap-6">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/lawyers" className={linkClass}>
            Lawyers
          </NavLink>
         
          <NavLink to="/booking-history" className={linkClass}>
            Booking History
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </div>

        {/* Button */}
        <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Login
        </button>
      </div>
    </nav>
  );
};