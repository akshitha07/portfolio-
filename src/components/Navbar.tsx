import { useState, useEffect } from "react";

const links = ["home", "about", "portfolio", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 py-4 px-8 transition-all ${scrolled ? "bg-black shadow-lg" : "bg-transparent"}`}>
      <ul className="flex justify-center space-x-6 text-white text-sm font-semibold">
        {links.map(link => (
          <li key={link}>
            <a href={`#${link}`} className="hover:text-[#B2FF33] transition">
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}