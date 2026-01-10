"use client";

import Link from "next/link";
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
        { href: "/products", label: "Invoice", description: "Create & send invoices" },
        { href: "/products", label: "Payment Link", description: "Share payment links" },
      ]
    },
    {
      label: "Solutions",
      dropdownItems: [
        { href: "/solutions/ecommerce", label: "E-Commerce", description: "For online stores" },
        { href: "/solutions", label: "Marketplace", description: "Multi-vendor platforms" },
        { href: "/solutions", label: "SaaS", description: "Subscription business" },
        { href: "/solutions", label: "Education", description: "Online courses" },
      ]
    },
    {
      label: "Developers",
      dropdownItems: [
        { href: "/developers", label: "API Documentation", description: "Complete API reference" },
        { href: "/developers", label: "SDK & Plugins", description: "Official libraries" },
        { href: "/developers", label: "Integration Guide", description: "Step-by-step guides" },
        { href: "/developers", label: "API Status", description: "System status" },
      ]
    },
    {
      label: "Resources",
      dropdownItems: [
        { href: "/resources/blog", label: "Blog", description: "Latest news & updates" },
        { href: "/resources", label: "Case Studies", description: "Success stories" },
        { href: "/resources/help-center", label: "Help Center", description: "FAQs & guides" },
        { href: "/pricing", label: "Pricing", description: "Transparent pricing" },
      ]
    },
    {
      label: "Company",
      dropdownItems: [
        { href: "/about", label: "About Us", description: "Our story & mission" },
        { href: "/company/careers", label: "Careers", description: "Join our team" },
        { href: "/contact", label: "Contact", description: "Get in touch" },
        { href: "/company/security", label: "Security", description: "Trust & compliance" },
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
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/home" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition">
              PayDashNet
            </Link>
          </div>

          {/* Desktop Navigation with Dropdowns */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition rounded-lg hover:bg-gray-50"
                >
                  {link.label}
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {activeDropdown === link.label && (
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
                )}
              </div>
            ))}

            <Link
              href="/contact"
              className="ml-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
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
                <div key={link.label}>
                  <button
                    onClick={() => handleDropdownToggle(link.label)}
                    className="w-full flex items-center justify-between px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition"
                  >
                    {link.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {/* Mobile Dropdown Items */}
                  {activeDropdown === link.label && (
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
