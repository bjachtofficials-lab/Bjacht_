import React, { useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './style.css';

const CookiePolicy = () => {
  const { t } = useLanguage();

  useEffect(() => {
    return () => {};
  }, []);

  const cookieTypes = t('cookie_policy.cookie_types', { returnObjects: true });

  const handleWhatsAppClick = () => {
    const phoneNumber = '+33142155759';
    const message = `Hello! I have a question about your ${t('cookie_policy.title')}.`;
    const whatsappURL = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <div className="cookie-policy-page">
      <div className="gradient-bg"></div>
      
      <div className="cookie-container">
        <div className="cookie-header">
          <h1>{t('cookie_policy.title')}</h1>
          <div className="header-underline"></div>
        </div>
        
        <div className="policy-sections">
          <div className="policy-section">
            <div className="section-header">
              <div className="section-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              </div>
              <h2>{t('cookie_policy.about_cookies')}</h2>
            </div>
            
            <div className="section-content">
              <p>
                {t('cookie_policy.about_text1')}
              </p>
              <p>
                {t('cookie_policy.about_text2')}{" "}
                <span className="highlight">{t('cookie_policy.privacy_policy')}</span>.
              </p>
            </div>
            
            <div className="section-divider"></div>
          </div>
          
          <div className="policy-section">
            <div className="section-header">
              <div className="section-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"></path>
                </svg>
              </div>
              <h2>{t('cookie_policy.what_are_cookies')}</h2>
            </div>
            
            <div className="section-content">
              <p>
                {t('cookie_policy.what_text1')}{" "}
                <span className="highlight">{t('cookie_policy.small_text_files')}</span>{" "}
                {t('cookie_policy.what_text2')}
              </p>
              <p>
                {t('cookie_policy.what_text3')}
              </p>
            </div>
            
            <div className="section-divider"></div>
          </div>
          
          <div className="policy-section">
            <div className="section-header">
              <div className="section-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </div>
              <h2>{t('cookie_policy.how_use_cookies')}</h2>
            </div>
            
            <div className="section-content">
              <p>
                {t('cookie_policy.how_text1')}{" "}
                <span className="highlight">{t('cookie_policy.first_party')}</span>{" "}
                {t('cookie_policy.and')}{" "}
                <span className="highlight">{t('cookie_policy.third_party')}</span>{" "}
                {t('cookie_policy.how_text2')}
              </p>
              <p>
                <span className="highlight">{t('cookie_policy.first_party')}</span>{" "}
                {t('cookie_policy.how_text3')}
              </p>
              <p>
                <span className="highlight">{t('cookie_policy.third_party')}</span>{" "}
                {t('cookie_policy.how_text4')}{" "}
                <span className="highlight">{t('cookie_policy.works')}</span>{" "}
                {t('cookie_policy.how_text5')}{" "}
                <span className="highlight">{t('cookie_policy.interact')}</span>{" "}
                {t('cookie_policy.how_text6')}{" "}
                <span className="highlight">{t('cookie_policy.security')}</span>{" "}
                {t('cookie_policy.how_text7')}{" "}
                <span className="highlight">{t('cookie_policy.ads')}</span>{" "}
                {t('cookie_policy.how_text8')}{" "}
                <span className="highlight">{t('cookie_policy.experience')}</span>{" "}
                {t('cookie_policy.how_text9')}{" "}
                <span className="highlight">{t('cookie_policy.speed')}</span>{" "}
                {t('cookie_policy.how_text10')}
              </p>
            </div>
            
            <div className="section-divider"></div>
          </div>
          
          <div className="policy-section">
            <div className="section-header">
              <div className="section-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path d="M12 2a10 10 0 1 0 10 10"></path>
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
              </div>
              <h2>{t('cookie_policy.types_of_cookies')}</h2>
            </div>
            
            <div className="section-content">
              <p>
                {t('cookie_policy.types_text')}
              </p>
              
              <div className="cookie-types-container">
                <div className="five-cards-grid">
                  {cookieTypes.map((type, index) => (
                    <div key={index} className="cookie-type-card">
                      <div className="cookie-type-header">
                        <div className="cookie-type-icon">
                          {index === 0 && (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                            </svg>
                          )}
                          {index === 1 && (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                              <path d="M12 2a10 10 0 1 0 10 10"></path>
                            </svg>
                          )}
                          {index === 2 && (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                              <circle cx="12" cy="12" r="10"></circle>
                              <circle cx="12" cy="12" r="6"></circle>
                              <circle cx="12" cy="12" r="2"></circle>
                            </svg>
                          )}
                          {index === 3 && (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                              <polyline points="2 17 12 22 22 17"></polyline>
                              <polyline points="2 12 12 17 22 12"></polyline>
                            </svg>
                          )}
                          {index === 4 && (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                              <circle cx="12" cy="12" r="3"></circle>
                              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                            </svg>
                          )}
                        </div>
                        <h3 className="cookie-type-title">{type.title}</h3>
                      </div>
                      <div className="cookie-type-description">
                        {type.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="section-divider"></div>
          </div>
          
          <div className="policy-section">
            <div className="section-header">
              <div className="section-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
              </div>
              <h2>{t('cookie_policy.control_preferences')}</h2>
            </div>
            
            <div className="section-content">
              <p>
                {t('cookie_policy.control_text1')}
              </p>
              <p>
                {t('cookie_policy.control_text2')}{" "}
                <a href="https://wikipedia.org" target="_blank" rel="noopener noreferrer" className="link">{t('cookie_policy.wikipedia')}</a> ,{" "}
                <a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className="link">{t('cookie_policy.allaboutcookies')}</a>.
              </p>
            </div>
            
            <div className="whatsapp-contact">
              <h3>{t('cookie_policy.whatsapp_title')}</h3>
              <button 
                className="whatsapp-btn"
                onClick={handleWhatsAppClick}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.76.982.998-3.677-.236-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.495-8.411"></path>
                </svg>
                <span>{t('cookie_policy.whatsapp_button')}</span>
              </button>
              <p style={{ marginTop: '15px', fontSize: '14px', color: '#8892b0' }}>
                {t('cookie_policy.whatsapp_note')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;