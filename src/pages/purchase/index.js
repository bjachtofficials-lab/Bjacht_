import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './style.css';

const PurchaseSection = () => {
  const { t } = useLanguage();

  const handleContactClick = () => {
    const phoneNumber = "1234567890";
    const message = "Hello! I'm interested in your yacht services and would like to discuss available models.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="purchase-section-wrapper">
      <div className="purchase-content-wrapper">
        <div className="purchase-text-container">
          <h1 className="purchase-title">
            {t('purchase_section.title')}
          </h1>
          
          <div className="purchase-main-text">
            <p>{t('purchase_section.main_text')}</p>
          </div>

          <div className="purchase-dream-section">
            <h2 className="purchase-dream-title">
              {t('purchase_section.dream_title')}
            </h2>
            
            <p className="purchase-dream-text">
              {t('purchase_section.dream_text1')}
            </p>
            
            <p className="purchase-dream-text">
              {t('purchase_section.dream_text2')}{" "}
              <span className="purchase-motto">
                {t('purchase_section.dream_motto')}
              </span>{" "}
              {t('purchase_section.dream_text3')}
            </p>
          </div>
        </div>

        <div className="purchase-button-container">
          <button 
            className="purchase-contact-button"
            onClick={handleContactClick}
          >
            {t('purchase_section.contact_button')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseSection;