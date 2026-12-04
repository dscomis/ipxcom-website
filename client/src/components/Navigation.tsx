import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, ExternalLink } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/platform", label: "Platform" },
    { href: "/build", label: "Build" },
    { href: "/operate", label: "Operate" },
    { href: "/intelligence", label: "Intelligence" },
    { href: "/industries", label: "Industries" },
    { href: "/mining", label: "Mining" },
    { href: "/supply-chain", label: "Supply Chain" },
    { href: "/past-performance", label: "Past Performance" },
    { href: "/spartan-buildings", label: "Spartan" },
    { href: "/spartan-mock", label: "Spartan Mock" },
    { href: "/company", label: "Company" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-[#00d9ff]/20">
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-2 cursor-pointer">
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-['Orbitron'] font-bold tracking-tight text-white">IPXCOM</span>
                <span className="text-[10px] font-['Orbitron'] tracking-[0.2em] text-[#00d9ff] uppercase">Operational Infrastructure</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span
                  className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    location === item.href
                      ? "text-[#00d9ff] border-b-2 border-[#00d9ff]"
                      : "text-gray-300 hover:text-[#00d9ff] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Spartan Buildings external link */}
          <a
            href="https://3001-i3qb7mwcom99t95gx0sef-38462b57.us2.manus.computer"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 border border-[#00d9ff]/40 text-[#00d9ff] text-xs font-['Fira_Code'] tracking-wider uppercase hover:bg-[#00d9ff]/10 transition-all"
          >
            <ExternalLink size={11} />
            Spartan Site
          </a>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link href="/about">
              <button className="px-6 py-2 bg-[#00d9ff] text-[#0f1419] font-medium hover:glow-cyan transition-all duration-300">
                Contact
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-300 hover:text-[#00d9ff]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#00d9ff]/20">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <div
                  className={`block px-4 py-3 text-sm font-medium ${
                    location === item.href
                      ? "text-[#00d9ff] bg-white/5"
                      : "text-gray-300 hover:text-[#00d9ff] hover:bg-white/5"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </div>
              </Link>
            ))}
            <Link href="/about">
              <button
                className="w-full mt-4 px-6 py-2 bg-[#00d9ff] text-[#0f1419] font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
