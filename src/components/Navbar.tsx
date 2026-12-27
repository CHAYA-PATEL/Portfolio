const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#competencies" },
  { label: "Experience", href: "#experience" },
  // { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <ul>
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
