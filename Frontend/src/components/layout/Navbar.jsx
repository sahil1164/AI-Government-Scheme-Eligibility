import { NavLink } from "react-router-dom";

export default function Navbar() {
  const getLinkClass = ({ isActive }) =>
    `pb-1 border-b-2 transition-colors ${
      isActive
        ? "border-orange-300 text-orange-300 font-bold"
        : "border-transparent hover:text-orange-300 hover:border-orange-300"
    }`;

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">
          SmartScheme AI 🇮🇳
        </h1>

        {/* Navigation Wrapper */}
        <div className="flex items-center gap-10">
          {/* Main Menu */}
          <div className="space-x-6 text-base font-medium flex items-center hidden md:flex">
            <NavLink to="/" className={getLinkClass}>
              Home
            </NavLink>

            <NavLink to="/schemes" className={getLinkClass}>
              Schemes
            </NavLink>

            <NavLink to="/check-eligibility" className={getLinkClass}>
              Eligibility
            </NavLink>

            <NavLink to="/dashboard" className={getLinkClass}>
              Dashboard
            </NavLink>
          </div>


        </div>
      </div>
    </nav>
  );
}