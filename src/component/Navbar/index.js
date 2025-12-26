import React, { useState, useEffect, useRef } from 'react';
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom'; // یہاں تبدیلی
import { useLanguage } from '../../contexts/LanguageContext';
import logo from '../assets/images/logoooooooo.png';
import './style.css';

const Navbar = () => {
  const { currentLang, changeLanguage, t, availableLanguages, isRTL } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const location = useLocation(); 

  const languageRef = useRef(null);
  const mobileToggleRef = useRef(null);

  const navItems = [
    { id: 'home', translationKey: 'navbar.home', path: '/' },
    { id: 'about', translationKey: 'navbar.about', path: '/about' },
    { id: 'purchase', translationKey: 'navbar.purchase', path: '/purchase' },
    { id: 'rental', translationKey: 'navbar.rental', path: '/rental' },
    { id: 'events', translationKey: 'navbar.events', path: '/events' },
    { id: 'job-offer', translationKey: 'navbar.job_offer', path: '/job-offer' },
    { id: 'contact', translationKey: 'navbar.contact', path: '/contact' },
  ];

  const currentLanguage = availableLanguages.find(lang => lang.code === currentLang);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setIsLanguageDropdownOpen(false);
      }

      if (window.innerWidth <= 1024 &&
        mobileToggleRef.current &&
        !mobileToggleRef.current.contains(event.target) &&
        !event.target.closest('.nav-links')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLanguageChange = (langCode) => {
    changeLanguage(langCode);
    setIsLanguageDropdownOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`navbar ${isRTL ? 'rtl' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/">
            <img src={logo} alt="Yacht Services Logo" className="logo-image" />
          </Link>
        </div>

        <button
          className="mobile-toggle"
          onClick={toggleMobileMenu}
          ref={mobileToggleRef}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
        
        <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.path}
                className={isActive(item.path) ? 'active' : ''}
                onClick={handleNavClick}
              >
                {t(item.translationKey)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="language-selector-wrapper" ref={languageRef}>
          <div
            className="language-selector-current"
            onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
          >
            <div className="current-language">
              <img
                src={currentLanguage.flag}
                alt={currentLanguage.name}
                className="flag-icon"
                loading="lazy"
              />
              <span className="language-code">{currentLanguage.code.toUpperCase()}</span>
            </div>
            <FaChevronDown className={`language-chevron ${isLanguageDropdownOpen ? 'open' : ''}`} />
          </div>

          {isLanguageDropdownOpen && (
            <div className="language-dropdown show">
              {availableLanguages.map((language) => (
                <div
                  key={language.code}
                  className={`language-option ${currentLang === language.code ? 'active' : ''}`}
                  onClick={() => handleLanguageChange(language.code)}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => e.key === 'Enter' && handleLanguageChange(language.code)}
                >
                  <img
                    src={language.flag}
                    alt={language.name}
                    className="flag-icon"
                    loading="lazy"
                  />
                  <span className="language-name">{language.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;