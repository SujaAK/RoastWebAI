import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
 
const Footer = () => (
  <footer
    className="px-6 sm:px-12 lg:px-24 py-16 mt-8"
    style={{
      background: "rgba(0,0,0,0.4)",
      borderTop: "1px solid rgba(255,255,255,0.05)",
      fontFamily: "'Syne', sans-serif",
    }}
  >
    {/* CTA Bar */}
    <div
      className="rounded-2xl px-8 py-8 mb-14 flex flex-col sm:flex-row items-center justify-between gap-6"
      style={{
        background: "linear-gradient(135deg, rgba(255,69,0,0.15), rgba(194,65,12,0.1))",
        border: "1px solid rgba(255,69,0,0.2)",
      }}
    >
      <div>
        <p className="text-white font-black text-xl sm:text-2xl">Let's talk →</p>
        <p className="text-gray-500 text-sm mt-1">contact@easifytechnologies.com</p>
      </div>
      <a
        href="mailto:contact@easifytechnologies.com"
        className="px-6 py-3 rounded-xl text-white font-bold text-sm transition-all flex-shrink-0"
        style={{ background: "linear-gradient(135deg, #ff4500, #c2410c)", boxShadow: "0 0 20px rgba(255,69,0,0.3)" }}
      >
        Get in Touch
      </a>
    </div>
 
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm" style={{ background: "linear-gradient(135deg, #ff4500, #c2410c)" }}>🔥</div>
          <span className="text-white font-black text-lg">Roast<span style={{ color: "#ff6b35" }}>AI</span></span>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed">
          Honest, brutal, pixel-perfect website critiques. One URL at a time.
        </p>
      </div>
 
      <div className="grid grid-cols-2 gap-8">
        <div>
          <h3 className="text-white font-bold text-sm mb-4 tracking-wide">Company</h3>
          <ul className="space-y-2">
            {[
              { label: "Easify Technologies", href: "https://easifytechnologies.com/" },
              { label: "Services", href: "https://easifytechnologies.com/services/" },
              { label: "Work", href: "https://easifytechnologies.com/work/" },
              { label: "About", href: "https://easifytechnologies.com/about/" },
            ].map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-orange-400 text-sm transition">{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold text-sm mb-4 tracking-wide">Solutions</h3>
          <ul className="space-y-2">
            {[
              { label: "Web Dev", href: "https://easifytechnologies.com/service/web-design-development/" },
              { label: "SEO", href: "https://easifytechnologies.com/digital-marketing/seo-services/" },
              { label: "Strategy", href: "https://easifytechnologies.com/service/digital-strategy-consulting/" },
            ].map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-orange-400 text-sm transition">{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
 
      <div>
        <h3 className="text-white font-bold text-sm mb-4 tracking-wide">Follow</h3>
        <div className="flex gap-3">
          {[
            { icon: FaFacebookF, href: "https://facebook.com/easifytechnologies" },
            { icon: FaInstagram, href: "https://instagram.com/easifytechnologies" },
            { icon: FaLinkedinIn, href: "https://linkedin.com/company/easifytechnologies" },
          ].map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,69,0,0.2)"; e.currentTarget.style.borderColor = "rgba(255,69,0,0.3)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </div>
 
    <div className="h-px mb-8" style={{ background: "rgba(255,255,255,0.05)" }} />
 
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-600">
      <span>© {new Date().getFullYear()} RoastAI by Easify Technologies. All rights reserved.</span>
      <div className="flex gap-6">
        {[
          { label: "Terms", href: "https://easifytechnologies.com/terms-conditions/" },
          { label: "Privacy", href: "https://easifytechnologies.com/privacy-policy/" },
          { label: "Refund Policy", href: "https://easifytechnologies.com/cancellation-refund-policy/" },
        ].map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">{label}</a>
        ))}
      </div>
    </div>
  </footer>
);
 
export default Footer;