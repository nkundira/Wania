import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon, PencilIcon } from "./icons.jsx";

const links = [
  { href: "#life", label: "My life" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ name, logo, canEdit, onEdit }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <nav className="navbar__inner container" aria-label="Primary">
        <a href="#top" className="navbar__brand" onClick={() => setOpen(false)}>
          <span className={`navbar__logo ${logo ? "navbar__logo--image" : ""}`}>
            {logo ? <img src={logo} alt="" /> : (name || "S").charAt(0)}
          </span>
          <span>{name || "Portfolio"}</span>
        </a>

        <ul className="navbar__links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          {canEdit && (
            <li>
              <button type="button" className="navbar__cta" onClick={onEdit}>
                <PencilIcon />
                Customize
              </button>
            </li>
          )}
        </ul>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      <div className={`mobile-menu ${open ? "mobile-menu--open" : ""}`}>
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          {canEdit && (
            <li>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  setOpen(false);
                  onEdit();
                }}
              >
                <PencilIcon />
                Customize
              </button>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
