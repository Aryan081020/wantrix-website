import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { scrollToContact } from '../utils/scrollToContact';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        scrollToContact();
      }, 100);
    } else {
      scrollToContact();
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    let rafId: number;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);
        rafId = 0;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Results', path: '/results' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/85 backdrop-blur-xl border-b border-gray-200 py-5 shadow-sm' : 'bg-white/85 backdrop-blur-xl py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between gap-10">
          <Link to="/" className="flex items-center flex-shrink-0">
            <img
              src="/Asset_3.svg"
              alt="Wantrix Logo"
              className="h-14 md:h-16 w-auto"
              style={{ maxHeight: 'none' }}
              loading="eager"
            />
          </Link>

          <div className="hidden md:flex items-center space-x-8 flex-1 justify-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-apple-nav font-body transition-colors duration-200 ${
                  location.pathname === link.path
                    ? 'text-apple-blue'
                    : 'text-apple-text hover:text-apple-blue'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button
            onClick={handleGetStarted}
            className="hidden md:block apple-button-primary whitespace-nowrap"
          >
            Get Started
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-apple-text"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl mt-4 mx-6 p-6 space-y-4 rounded-2xl shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block w-full text-left transition-colors py-2 ${
                location.pathname === link.path
                  ? 'text-apple-blue'
                  : 'text-apple-text hover:text-apple-blue'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button
            onClick={handleGetStarted}
            className="block w-full apple-button-primary text-center"
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}
