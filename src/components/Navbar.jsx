import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/hayaan-logo-light-bg.svg";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  {
    to: "/services",
    label: "Services",
    children: [
      { to: "/services/website", label: "Website" },
      { to: "/services/mobile-app", label: "Mobile App" },
      { to: "/services/systems", label: "Systems" },
      { to: "/services/ui-ux", label: "UI/UX Design" },
      { to: "/services/branding", label: "Brand & Logo" },
    ],
  },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/team", label: "Our Team" },
  { to: "/contact", label: "Contact" },
];

const Chevron = ({ open }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    className={`transition-transform ${open ? "rotate-180" : ""}`}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = useState(false); // mobile menu
  const [sub, setSub] = useState(null); // mobile submenu
  const { pathname } = useLocation();

  const close = () => {
    setOpen(false);
    setSub(null);
  };

  const linkClass = ({ isActive }) =>
    `font-['Plus_Jakarta_Sans'] text-sm font-semibold transition hover:text-[#A78BFA] ${
      isActive ? "text-[#3925A5]" : "text-[#111827]"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#A78BFA]/30 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link to="/" onClick={close}>
          <img src={logo} alt="Hayaan Web and Design" className="h-12 w-auto" />
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) =>
            l.children ? (
              <li key={l.to} className="group relative">
                <NavLink
                  to={l.to}
                  className={() =>
                    `flex items-center gap-1 font-['Plus_Jakarta_Sans'] text-sm font-semibold transition hover:text-[#A78BFA] ${
                      pathname.startsWith(l.to) ? "text-[#3925A5]" : "text-[#111827]"
                    }`
                  }
                >
                  {l.label}
                  <Chevron />
                </NavLink>

                {/* padding-top = bridge si menu-ga u xirmin marka mouse-ka hoos loo dhaqaajiyo */}
                <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="w-52 rounded-2xl border border-[#A78BFA]/30 bg-white p-2 shadow-xl">
                    {l.children.map((c) => (
                      <li key={c.to}>
                        <Link
                          to={c.to}
                          className="block rounded-xl px-4 py-2.5 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#111827] transition hover:bg-[#F5F3FF] hover:text-[#3925A5]"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === "/"} className={linkClass}>
                  {l.label}
                </NavLink>
              </li>
            )
          )}
        </ul>

        <Link
          to="/about"
          className="hidden rounded-full bg-[#3925A5] px-6 py-2.5 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-white transition hover:bg-[#A78BFA] md:inline-block"
        >
          Get Started
        </Link>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-[#24134D] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="max-h-[80vh] space-y-1 overflow-y-auto border-t border-[#A78BFA]/30 bg-white px-6 py-4 md:hidden">
          {links.map((l) =>
            l.children ? (
              <li key={l.to}>
                <button
                  onClick={() => setSub(sub === l.to ? null : l.to)}
                  aria-expanded={sub === l.to}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 font-['Plus_Jakarta_Sans'] font-semibold text-[#111827]"
                >
                  {l.label}
                  <Chevron open={sub === l.to} />
                </button>
                {sub === l.to && (
                  <ul className="ml-3 mt-1 space-y-1 border-l-2 border-[#A78BFA]/40 pl-3">
                    {l.children.map((c) => (
                      <li key={c.to}>
                        <Link
                          to={c.to}
                          onClick={close}
                          className="block rounded-lg px-3 py-2 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#111827] hover:bg-[#F5F3FF]"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  onClick={close}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2 font-['Plus_Jakarta_Sans'] font-semibold ${
                      isActive ? "bg-[#F5F3FF] text-[#3925A5]" : "text-[#111827]"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            )
          )}
          <li className="pt-2">
            <Link
              to="/contact"
              onClick={close}
              className="block rounded-full bg-[#3925A5] px-6 py-3 text-center font-['Plus_Jakarta_Sans'] font-semibold text-white"
            >
              Get Started
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}