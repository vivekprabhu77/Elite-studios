import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/ELITE STUDIOS.png';
import { Send } from 'lucide-react';
import { prefetchPortfolio } from '../utils/portfolioStore';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'HOME', to: '/' },
    { label: 'ABOUT US', to: '/about' },
    { label: 'SERVICES', to: '/services' },
    { label: 'PORTFOLIO', to: '/work' },
    { label: 'CONTACT', to: '/contact' }
  ];

  // Helper to check if a navigation item is active
  const checkActive = (item) => {
    if (item.to.includes('#')) {
      const [path, hash] = item.to.split('#');
      return location.pathname === path && location.hash === `#${hash}`;
    }
    // If we're on the home page and there is a hash in location, HOME shouldn't be active
    if (item.to === '/' && location.pathname === '/' && location.hash) {
      return false;
    }
    return location.pathname === item.to;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
            ? 'py-2.5 bg-[#F9F6F0]/90 backdrop-blur-md shadow-[0_4px_20px_rgba(57,62,65,0.08)] border-b border-[#393E41]/10'
            : 'py-3 md:py-4 bg-transparent'
          }`}
      >
        <div className="max-w-[1600px] mx-auto flex items-center justify-between w-full relative h-14 px-4 sm:px-6 lg:px-12">
          {/* Logo */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 lg:top-auto lg:translate-y-0 lg:-top-[55px] z-50">
            <Link to="/" className="flex items-center group">
              <img
                src={logo}
                alt="Elite Studios"
                className="w-auto object-contain transition-all duration-500 group-hover:scale-[1.01] h-[110px] sm:h-[120px] lg:h-[180px] mobile-logo-img"
              />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10 mx-auto">
            {navItems.map((item) => {
              const isActive = checkActive(item);
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  onMouseEnter={item.to === '/work' ? () => prefetchPortfolio({ imageLimit: 6 }) : undefined}
                  onFocus={item.to === '/work' ? () => prefetchPortfolio({ imageLimit: 6 }) : undefined}
                  onTouchStart={item.to === '/work' ? () => prefetchPortfolio({ imageLimit: 6 }) : undefined}
                  className={`text-[10px] font-bold tracking-[0.25em] transition-all duration-300 relative py-1 uppercase ${
                    isActive ? 'text-[#B68631]' : 'text-[#393E41]/80 hover:text-[#B68631]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#B68631]"></span>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block z-50 mr-6 lg:mr-12 xl:mr-20">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] border border-[#B68631] text-[#B68631] transition-all duration-300 hover:bg-[#B68631] hover:text-[#F9F6F0] rounded-md"
            >
              <span>LET'S TALK</span>
              <Send className="w-3 h-3" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              const next = !isMobileMenuOpen;
              setIsMobileMenuOpen(next);
              if (next) prefetchPortfolio({ imageLimit: 6 });
            }}
            className="lg:hidden p-2.5 z-50 relative focus:outline-none ml-auto flex items-center justify-center min-w-[44px] min-h-[44px]"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <div className="w-6 h-4 flex flex-col justify-between pointer-events-none">
              <span className={`w-full h-0.5 bg-[#393E41] transition-all duration-300 origin-left ${isMobileMenuOpen ? 'rotate-45 translate-y-[-1px]' : ''}`}></span>
              <span className={`w-full h-0.5 bg-[#393E41] transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-[#393E41] transition-all duration-300 origin-left ${isMobileMenuOpen ? '-rotate-45 translate-y-[1px]' : ''}`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div className={`fixed inset-0 z-45 bg-[#F9F6F0] flex flex-col justify-center items-center px-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none translate-y-4'}`}>
        <div className="flex flex-col gap-6 text-center">
          {navItems.map((item, idx) => {
            const isActive = checkActive(item);
            return (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ transitionDelay: `${idx * 0.06}s` }}
                className={`text-xl font-light tracking-widest uppercase hover:text-[#B68631] transition-colors duration-300 ${
                  isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                } transition-all duration-500 ${isActive ? 'text-[#B68631]' : 'text-[#393E41]'}`}
              >
                {item.label}
              </NavLink>
            );
          })}
          <Link
            to="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`mt-8 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest border border-[#B68631] text-[#B68631] transition-colors duration-300 bg-transparent rounded-md hover:bg-[#B68631] hover:text-[#F9F6F0] flex items-center justify-center gap-2 ${
              isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            } transition-all duration-500`}
            style={{ transitionDelay: '0.4s' }}
          >
            <span>LET'S TALK</span>
            <Send className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </>
  );
}

