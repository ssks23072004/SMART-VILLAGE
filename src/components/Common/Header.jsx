import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe, faSignInAlt, faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { useTranslation } from 'react-i18next'; 
import '../../assets/styles/Header.css'; 

const Header = () => {
    const { t, i18n } = useTranslation();

    const changeLanguage = (lng) => {
        // i18n लाइब्रेरी भाषा बदलती है और इसे localStorage में सेव करती है
        i18n.changeLanguage(lng);
    };

    // मेन्यू लिंक्स
    const navLinks = [
        { path: "/", labelKey: "home" },
        { path: "/about", labelKey: "about" },
        { path: "/reports", labelKey: "reports", dropdown: [
            { path: "/reports/village", label: "Village Reports" },
            { path: "/reports/district", label: "District Reports" }
        ]},
        { path: "/gallery", labelKey: "gallery" },
        { path: "/downloads", labelKey: "downloads" },
        { path: "/contact", labelKey: "contact" }
    ];

    return (
        <header className="main-header">
            <div className="header-top">
                <div className="logo-title">
                    {/* Public फ़ोल्डर से logo.png लोड करें */}
                    <img src="/logo.png" alt="Project Logo" className="logo" />
                    <h1>{t('project_title')}</h1>
                </div>
            </div>

            <nav className="main-nav">
                <ul className="nav-links">
                    {navLinks.map(link => (
                        <li key={link.labelKey} className={link.dropdown ? "dropdown" : ""}>
                            <Link to={link.path}>
                                {t(link.labelKey)} 
                                {link.dropdown && <FontAwesomeIcon icon={faCaretDown} className="dropdown-icon" />}
                            </Link>
                            {link.dropdown && (
                                <ul className="dropdown-menu">
                                    {link.dropdown.map(item => (
                                        <li key={item.path}>
                                            <Link to={item.path}>{item.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                    
                    {/* Language Selector */}
                    <li className="language-selector">
                        <FontAwesomeIcon icon={faGlobe} className="globe-icon" />
                        <div className="language-btn-group">
                            <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'active-lang' : ''}>EN</button>
                            <button onClick={() => changeLanguage('hi')} className={i18n.language === 'hi' ? 'active-lang' : ''}>HI</button>
                        </div>
                    </li>

                    {/* Login Button */}
                    <li className="login-item">
                        <Link to="/login" className="login-button">
                            <FontAwesomeIcon icon={faSignInAlt} /> {t('login')}
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;
