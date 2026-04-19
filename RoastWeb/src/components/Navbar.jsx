import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
 
const Navbar = () => {
  const [showServices, setShowServices] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
 
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
 
  const closeMenus = () => {
    setShowServices(false);
    setMobileMenuOpen(false);
  };
 
  const services = [
    { label: "Web Solutions", href: "https://easifytechnologies.com/service/web-design-and-development/" },
    { label: "Digital Marketing", href: "https://easifytechnologies.com/service/digital-marketing/" },
    { label: "Strategy & Consulting", href: "https://easifytechnologies.com/service/digital-strategy-consulting/" },
    { label: "Easify AI", href: "https://easifytechnologies.com/service/easify-ai/" },
  ];
 
  return (
    <nav
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        fontFamily: "'Syne', sans-serif",
        background: scrolled
          ? "rgba(8,8,12,0.95)"
          : "rgba(8,8,12,1)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5" onClick={closeMenus}>
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-base font-black"
              style={{ background: "linear-gradient(135deg, #ff4500, #c2410c)" }}
            >
              🔥
            </div>
            <span className="text-white font-black text-xl tracking-tight">
              Roast<span className="text-orange-500">AI</span>
            </span>
          </Link>
 
          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1 list-none">
            {[
              { label: "Home", to: "/" },
              { label: "Company", href: "https://easifytechnologies.com" },
            ].map(({ label, to, href }) => (
              <li key={label}>
                {to ? (
                  <Link
                    to={to}
                    onClick={closeMenus}
                    className="px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 text-sm font-medium"
                  >
                    {label}
                  </Link>
                ) : (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 text-sm font-medium"
                  >
                    {label}
                  </a>
                )}
              </li>
            ))}
 
            {/* Services dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setShowServices(true)}
              onMouseLeave={() => setShowServices(false)}
            >
              <button className="px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 text-sm font-medium flex items-center gap-1">
                Services
                <svg className={`w-3 h-3 transition-transform duration-200 ${showServices ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {showServices && (
                <div
                  className="absolute top-full left-0 mt-2 w-56 rounded-xl overflow-hidden shadow-2xl"
                  style={{
                    background: "rgba(15,15,20,0.98)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    backdropFilter: "blur(20px)",
                  }}
                >
                  {services.map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-4 py-3 text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </li>
 
            <li>
              <a
                href="https://easifytechnologies.com/contact/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 px-5 py-2 rounded-lg text-white text-sm font-semibold transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #ff4500, #c2410c)",
                  boxShadow: "0 0 20px rgba(255,69,0,0.3)",
                }}
                onMouseEnter={(e) => (e.target.style.boxShadow = "0 0 30px rgba(255,69,0,0.5)")}
                onMouseLeave={(e) => (e.target.style.boxShadow = "0 0 20px rgba(255,69,0,0.3)")}
              >
                Contact Us
              </a>
            </li>
          </ul>
 
          {/* Mobile toggle */}
          <button
            className="md:hidden text-gray-400 hover:text-white transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
 
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-t"
          style={{
            background: "rgba(8,8,12,0.98)",
            borderColor: "rgba(255,255,255,0.06)",
          }}
        >
          <div className="px-6 py-4 space-y-1">
            <Link to="/" onClick={closeMenus} className="block px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition text-sm font-medium">Home</Link>
            <a href="https://easifytechnologies.com" target="_blank" rel="noopener noreferrer" onClick={closeMenus} className="block px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition text-sm font-medium">Company</a>
 
            <details className="group">
              <summary className="list-none px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition text-sm font-medium cursor-pointer">Services ▾</summary>
              <div className="pl-4 mt-1 space-y-1">
                {services.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" onClick={closeMenus} className="block px-4 py-2 text-sm text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition">
                    {label}
                  </a>
                ))}
              </div>
            </details>
 
            <a href="https://easifytechnologies.com/contact/" target="_blank" rel="noopener noreferrer" onClick={closeMenus} className="block px-4 py-3 rounded-lg text-center text-white text-sm font-semibold mt-2" style={{ background: "linear-gradient(135deg, #ff4500, #c2410c)" }}>
              Contact Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
 
export default Navbar;