"use client";

import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Integrations", href: "/integrations" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Chrome Extension", href: "/chrome-extension" },
    { label: "Pricing", href: "/#pricing" },
  ],
  "Who is it for": [
    { label: "Agencies", href: "/for/agencies" },
    { label: "SaaS Teams", href: "/for/saas" },
    { label: "Startups", href: "/for/startups" },
    { label: "Freelancers", href: "/for/freelancers" },
    { label: "E-commerce", href: "/for/ecommerce" },
  ],
  "Use Cases": [
    { label: "QA Testing", href: "/use-cases/qa-testing" },
    { label: "Bug Reporting", href: "/use-cases/bug-reporting" },
    { label: "BugHerd alternative", href: "/compare/bugherd-alternative" },
    { label: "Marker.io alternative", href: "/compare/marker-io-alternative" },
    { label: "Userback alternative", href: "/compare/userback-alternative" },
    { label: "Jam alternative", href: "/compare/jam-alternative" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Changelog", href: "/changelog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Brand", href: "/brand" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/6 pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path d="M12 20h9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>
              <span className="font-semibold text-white text-[15px]">Annoture</span>
            </Link>
            <p className="text-sm text-white/35 leading-relaxed max-w-[220px] mb-5">
              QA bug capture and tracking for modern product teams.
            </p>
            <div className="flex gap-3">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/annoture/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Annoture on LinkedIn"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/8 transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="https://www.instagram.com/annoture/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Annoture on Instagram"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/8 transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <div className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-4">
                {section}
              </div>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") && !link.href.startsWith("/#") ? (
                      <Link
                        href={link.href}
                        className="text-sm text-white/35 hover:text-white/70 transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-white/35 hover:text-white/70 transition-colors"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/6">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Annoture. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/25">
            <button
              onClick={() => {
                localStorage.removeItem("cookie_consent");
                window.location.reload();
              }}
              className="text-white/45 underline underline-offset-2 hover:text-white/70 transition-colors"
            >
              Cookie settings
            </button>
            <span>·</span>
            <span>Made with</span>
            <span className="text-red-400">♥</span>
            <span>for QA teams everywhere</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
