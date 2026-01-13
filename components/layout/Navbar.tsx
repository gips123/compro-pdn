"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navLinks = [
    {
      label: "Products",
      dropdownItems: [
        { href: "/products/payment-gateway", label: "Payment Gateway", description: "Accept payments online" },
        { href: "/products/disbursement", label: "Disbursement", description: "Send bulk payments" },
      ]
    },
    {
      label: "Solutions",
      dropdownItems: [
        { href: "/solutions/small-business", label: "Small Business", description: "For small & medium businesses" },
        { href: "/solutions/enterprise-business", label: "Enterprise Business", description: "For large enterprises" },
      ]
    },
    // { href: "/developers", label: "Developers" },
    { href: "/pricing", label: "Pricing" },
    {
      label: "Resources",
      dropdownItems: [
        { href: "/resources/blog", label: "Blog", description: "Latest news & updates" },
        { href: "/resources/help-center", label: "Help Center", description: "FAQs & guides" },
      ]
    },
    {
      label: "Company",
      dropdownItems: [
        { href: "/about", label: "About Us", description: "Our story & mission" },
        // { href: "/company/careers", label: "Careers", description: "Join our team" },
        // { href: "/company/security", label: "Security", description: "Trust & compliance" },
        { href: "/contact", label: "Contact", description: "Get in touch" },
      ]
    },
  ];

  const isActive = (href: string) => {
    if (href === "/home") {
      return pathname === "/" || pathname === "/home";
    }
    return pathname.startsWith(href);
  };

  const handleDropdownToggle = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <nav className="fixed top-0 w-full bg-white backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link href="/home" className="flex items-center hover:opacity-80 transition">
              <Image 
                src="/g4.png" 
                alt="PDN - Pos Digital Nusantara" 
                width={150} 
                height={50}
                className="h-10 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation with Dropdowns - Centered */}
          <div className="hidden lg:flex items-center justify-center flex-1 space-x-1">
            {navLinks.map((link) => (
              'dropdownItems' in link ? (
                <div
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition rounded-lg hover:bg-gray-50"
                  >
                    {link.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu with bridge area */}
                  {activeDropdown === link.label && link.dropdownItems && (
                    <>
                      {/* Invisible bridge to prevent gap issues */}
                      <div className="absolute top-full left-0 w-full h-2" />
                      
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                        {link.dropdownItems.map((item, index) => (
                          <Link
                            key={index}
                            href={item.href}
                            className={`block px-4 py-3 hover:bg-gray-50 transition ${
                              isActive(item.href) ? 'bg-blue-50' : ''
                            }`}
                            onClick={() => setActiveDropdown(null)}
                          >
                            <div className="font-semibold text-gray-900 mb-0.5">{item.label}</div>
                            <div className="text-xs text-gray-600">{item.description}</div>
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition rounded-lg hover:bg-gray-50 ${
                    isActive(link.href) ? 'text-blue-600 bg-blue-50' : ''
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}
          </div>

          {/* Get Started Button - Right Side */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <Link
              href="/contact"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex-shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 transition"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                'dropdownItems' in link ? (
                  <div key={link.label}>
                    <button
                      onClick={() => handleDropdownToggle(link.label)}
                      className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition"
                    >
                      {link.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Mobile Dropdown Items */}
                    {activeDropdown === link.label && link.dropdownItems && (
                      <div className="ml-4 mt-2 space-y-1">
                        {link.dropdownItems.map((item, index) => (
                          <Link
                            key={index}
                            href={item.href}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setActiveDropdown(null);
                            }}
                            className={`block px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition ${
                              isActive(item.href) ? 'bg-blue-50 text-blue-600' : ''
                            }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition ${
                      isActive(link.href) ? 'bg-blue-50 text-blue-600' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              ))}
              
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition text-center font-medium mt-4"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
