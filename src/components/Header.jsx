import { NavLink } from "react-router-dom";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <nav className="px-10 py-4 bg-white shadow-sm flex list-none w-full justify-between items-center">
      <NavLink to="/" className="text-xl font-bold text-blue-600">
        UniEvents
      </NavLink>
      <div className="flex gap-8 items-center">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-medium"
              : "hover:text-blue-600 transition-colors"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/discover"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-medium"
              : "hover:text-blue-600 transition-colors"
          }
        >
          Discover
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-medium"
              : "hover:text-blue-600 transition-colors"
          }
        >
          About
        </NavLink>
        <NavLink to="/login">
          <Button
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            Login/Signup
          </Button>
        </NavLink>
      </div>
    </nav>
  );
}
