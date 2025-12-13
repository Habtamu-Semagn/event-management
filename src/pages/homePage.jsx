import { NavLink } from "react-router-dom";

export default function HomePage() {
  return (
    <div>
      <nav className="px-10 flex list-none w-full justify-between">
        <li>Event tool</li>
        <div className="flex gap-20">
          <li>Home</li>
          <li>Discover</li>
          <li>About</li>
          <NavLink to="/login">
            <li>Login/Signup</li>
          </NavLink>
        </div>
      </nav>
      <NavLink to="/dashboard">link to dashboard </NavLink>
    </div>
  );
}
