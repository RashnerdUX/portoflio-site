import { Link, NavLink, Outlet } from "react-router";
import "./grass.css";

const links = [
  { to: "/grass/policies/privacy", label: "Privacy" },
  { to: "/grass/policies/terms", label: "Terms" },
  { to: "/grass/delete-my-account", label: "Delete account" },
];

export default function GrassLayout() {
  return (
    <div className="grass-site">
      <header className="grass-header">
        <div className="grass-header-inner">
          <Link className="grass-brand" to="/grass" aria-label="Grass home">
            <span className="grass-brand-mark" aria-hidden="true">g</span>
            grass<span className="grass-brand-dot">.</span>
          </Link>
          <nav className="grass-nav" aria-label="Grass navigation">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} className={({ isActive }) => isActive ? "grass-nav-active" : undefined}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="grass-footer">
        <div className="grass-footer-inner">
          <p>Grass <span aria-hidden="true">·</span> Find your moment.</p>
          <nav aria-label="Grass footer navigation">
            {links.map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
        </div>
      </footer>
    </div>
  );
}
