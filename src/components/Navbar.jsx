import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getLinkClass = (path) => {
    const base = "font-label-caps text-label-caps transition-colors duration-300 cursor-pointer active:scale-95 pb-1";
    if (pathname === path) {
      return `${base} text-primary dark:text-on-primary border-b-2 border-primary dark:border-on-primary`;
    }
    return `${base} text-secondary hover:text-tech-accent border-b-2 border-transparent`;
  };

  return (
    <nav className={`fixed top-0 w-full z-50 bg-surface/70 dark:bg-void-black/70 backdrop-blur-xl border-b border-blueprint-line flex justify-between items-center px-margin-mobile md:px-margin-desktop transition-all duration-300 ${scrolled ? 'h-16 py-2' : 'h-20'}`}>
      <div className="flex items-center gap-4">
        <Link to="/" className="font-headline-md text-headline-md font-bold tracking-tighter text-primary dark:text-on-primary flex items-center gap-2">
          {/* Logo included to maintain branding consistency across all pages */}
          <img alt="RUSCO Logo" className="h-8 w-8 object-contain" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAZAAAAGQCAYAAACAvzbMAAAQAElEQVR4AeycTXrkSHJEc3QR9U3UJ9VCWkpH0GKuMNpoK211gtnNwKqLU2QSiQQCEeHuFq+/ZJHEj7vHMw8YOpDMf3rwHwQgAAEIQKCBAAbSAI1TIAABCEDg8cBA6AIIRBEgLwSKE8BAigtI+RCAAASiCGAgUeTJCwEIQKA4gcIGUpw85UMAAhAoTgADKS4g5UMAAhCIIoCBRJEnLwQKE6B0CIgABiIKfEEAAhCAwGUCGMhlZJwAAQhAAAIigIGIwuwv8kEAAhAwIICBGIjIECAAAQhEEMBAIqiTEwIQiCJA3o4EMJCOMAkFAQhAYCUCGMhKajNWCEAAAh0JYCAdYa4QijFCAAIQ+CCAgXyQ4DsEIAABCFwigIFcgMWhEIAABCDwiwAG8osFP0FgBgFyQMCGAAZiIyUDgQAEIDCXAAYylzfZIAABCNgQKGcgNuQZCAQgAIHiBP4OAAD//5ZjingAAAAGSURBVAMAa975P65KdJ8AAAAASUVORK5CYII=" />
          <span>RUSCO</span>
        </Link>
      </div>
      
      <div className="hidden md:flex items-center gap-stack-lg">
        <Link to="/product" className={getLinkClass('/product')}>Shop</Link>
        <Link to="/collections" className={getLinkClass('/collections')}>Collections</Link>
        <Link to="/archive" className={getLinkClass('/archive')}>Archive</Link>
        <Link to="/lab" className={getLinkClass('/lab')}>Lab</Link>
      </div>
      
      <div className="flex items-center gap-stack-md">
        <button className="material-symbols-outlined text-primary dark:text-on-primary hover:text-tech-accent transition-colors active:scale-95">shopping_bag</button>
        <button className="material-symbols-outlined text-primary dark:text-on-primary hover:text-tech-accent transition-colors active:scale-95">person</button>
        <button className="md:hidden active:scale-95" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`absolute top-full left-0 w-full bg-surface/95 dark:bg-void-black/95 backdrop-blur-xl border-b border-blueprint-line flex flex-col items-center py-stack-lg gap-stack-lg md:hidden transition-all duration-300 origin-top ${mobileMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}`}>
        <Link to="/product" className={getLinkClass('/product')}>Shop</Link>
        <Link to="/collections" className={getLinkClass('/collections')}>Collections</Link>
        <Link to="/archive" className={getLinkClass('/archive')}>Archive</Link>
        <Link to="/lab" className={getLinkClass('/lab')}>Lab</Link>
      </div>
    </nav>
  );
}
