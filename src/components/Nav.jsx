import React, { useState, useRef, useEffect } from 'react';
import { headerLogo } from "../assets/images";
import { hamburger } from "../assets/icons";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about-us", label: "About Us" },
    { href: "#products", label: "Products" },
    { href: "#contact-us", label: "Contact Us" },
  ];

  return (
    <header className="padding-x py-8 absolute z-10 w-full">
      <nav className="flex justify-between items-center max-container">
        <a href="/">
          <img
            src={headerLogo}
            alt="logo"
            width={129}
            height={29}
            className="m-0 w-[129px] h-[29px]"
          />
        </a>

        {/* Desktop Navigation */}
        <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-montserrat leading-normal text-lg text-slate-gray hover:text-gray-900 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Sign in */}
        <div className="flex gap-2 text-lg leading-normal font-medium font-montserrat max-lg:hidden wide:mr-24">
          <a href="/" className="hover:text-gray-900 transition-colors">Sign in</a>
          <span>/</span>
          <a href="/" className="hover:text-gray-900 transition-colors">Explore now</a>
        </div>

        {/* Mobile Menu Container */}
        <div className="hidden max-lg:block relative" ref={menuRef}>
          {/* Hamburger Button */}
          <button 
            className="z-20 relative"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <img 
              src={hamburger} 
              alt="hamburger icon" 
              width={25} 
              height={25}
              className={`transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : ''}`}
            />
          </button>

          {/* Dropdown Menu */}
          <div 
            className={`
              absolute top-12 right-0
              w-64 py-4 px-2
              backdrop-blur-md bg-white/80
              border border-gray-200
              rounded-xl shadow-lg
              transform transition-all duration-300 ease-in-out
              ${isMenuOpen 
                ? 'opacity-100 translate-y-0 visible' 
                : 'opacity-0 -translate-y-4 invisible'}
            `}
          >
            {/* Mobile Navigation Links */}
            <ul className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="
                      block px-4 py-2 rounded-lg
                      font-montserrat text-slate-gray
                      hover:bg-white/50 hover:text-gray-900
                      transition-colors
                    "
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="h-px bg-gray-200 my-2" />
              <li>
                <a
                  href="/"
                  className="block px-4 py-2 rounded-lg font-montserrat text-slate-gray hover:bg-white/50 hover:text-gray-900 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign in
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="
                    block px-4 py-2 rounded-lg
                    font-montserrat text-slate-gray
                    hover:bg-white/50 hover:text-gray-900
                    transition-colors
                  "
                  onClick={() => setIsMenuOpen(false)}
                >
                  Explore now
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
