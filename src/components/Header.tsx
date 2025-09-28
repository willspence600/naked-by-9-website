"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shows', label: 'Shows' },
  { href: '/merch', label: 'Merch' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu on window resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 py-4 px-4 md:px-8 flex justify-between items-center border-b border-neutral-700 relative bg-neutral-900">
      <Link href="/" className="flex items-center gap-3 z-20">
        {/* Placeholder for Round Logo - consider updating to match new vibe or remove if redundant with main logo */}
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-neutral-800 border-2 border-amber-600 flex items-center justify-center">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-red-700/50 transform rotate-45">
             {/* Inner swirl placeholder */}
          </div>
        </div>
        <Image src="/images/text-logo.png" alt="Naked By 9" width={150} height={50} />
      </Link>

      {/* Mobile Menu Button (Burger) */}
      <div className="md:hidden z-20">
        <button
          onClick={toggleMobileMenu}
          className="text-stone-300 focus:outline-none p-2" // Added padding for easier tap
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /> // X icon
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" /> // Burger icon - corrected last line for better burger
            )}
          </svg>
        </button>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:block">
        <ul className="flex space-x-4 md:space-x-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-lg font-sans text-stone-300 hover:text-amber-500 transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Navigation Menu (Overlay) */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-neutral-950/90 backdrop-blur-md z-10 flex flex-col items-center justify-center space-y-10 p-4"
          onClick={toggleMobileMenu} // Click outside content to close
        >
          <nav onClick={(e) => e.stopPropagation()} className="bg-neutral-800 p-8 rounded-xl shadow-2xl border-2 border-amber-600">
            <ul className="flex flex-col space-y-6 text-center">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="font-heading text-4xl text-stone-200 hover:text-amber-500 transition-colors block py-2"
                    onClick={toggleMobileMenu} // Close menu on link click
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div onClick={(e) => e.stopPropagation()} className="flex space-x-8">
             {/* Placeholder for social links in mobile menu - styled larger */}
            <a href="#" className="font-heading text-emerald-500 hover:text-emerald-400 text-3xl">IG</a>
            <a href="#" className="font-heading text-red-500 hover:text-red-400 text-3xl">FB</a>
            <a href="#" className="font-heading text-sky-500 hover:text-sky-400 text-3xl"> {/* Kept sky for YT as a tertiary accent */}
              YT
            </a>
          </div>
        </div>
      )}
    </header>
  );
} 