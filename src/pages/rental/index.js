import React from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import "./style.css";
import corsarioImage from "../../component/assets/images/Orlinskiiiiii.jpg"; 
import lupusmareImage from "../../component/assets/images/Sailing Yacht.webp";

const Rental = () => {
  const { t } = useLanguage();

  const handleWhatsAppContact = () => {
    const phoneNumber = "+33142155759"; 
    const message = "Hello, I'm interested in booking a yacht and would like more information.";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };
  const handleContact = (yachtName) => {
    const phoneNumber = "+33142155759";
    const message = `Hello, I'm interested in booking the ${yachtName} yacht and would like more information about availability and pricing.`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };

  const handleExpertContact = () => {
    const phoneNumber = "+33142155759";
    const message = "Hello, I need advice from your yacht experts about choosing the right yacht for my needs.";
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <section className="rental-section">
      
      <div className="rental-header">
        <h2>{t('rental.header_title')}</h2>
        <h3>
          {t('rental.header_subtitle')} <br />
          {t('rental.header_description')}
        </h3>
      </div>

      <div className="rental-cards">
        
        <div className="rental-card">
          <div className="yacht-image-container">
            <img src={corsarioImage} alt="Corsario Yacht" className="yacht-image" />
          </div>
          <h1>{t('rental.yacht_corsario')}</h1>
          <p className="yacht-price">{t('rental.yacht_corsario_price')}</p>
          <button 
            className="contact-booking-btn" 
            onClick={() => handleContact(t('rental.yacht_corsario'))}
          >
            {t('rental.contact_for_booking')}
          </button>
        </div>

        <div className="rental-card">
          <div className="yacht-image-container">
            <img src={lupusmareImage} alt="Lupus Mare Yacht" className="yacht-image" />
          </div>
          <h1>{t('rental.yacht_lupus_mare')}</h1>
          <p className="yacht-price">{t('rental.yacht_lupus_mare_price')}</p>
          <button 
            className="contact-booking-btn" 
            onClick={() => handleContact(t('rental.yacht_lupus_mare'))}
          >
            {t('rental.contact_for_booking')}
          </button>
        </div>

      </div>

      <p className="rental-footer-text">
        {t('rental.footer_text')}
      </p>

      <button className="contact-btn" onClick={handleWhatsAppContact}>
        {t('rental.contact_button')}
      </button>

      <div className="rental-extra">
        <p>
          {t('rental.extra_text')} <br />
          {t('rental.extra_text2')}{" "}
          <span>{t('rental.virtual_tour')}</span>{" "}
          {t('rental.extra_text3')}
        </p>

        <h4>{t('rental.expert_question')}</h4>
        <button className="expert-btn" onClick={handleExpertContact}>
          {t('rental.expert_button')}
        </button>
      </div>

    </section>
  );
};

export default Rental;