import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './style.css';
import visionImage1 from '../../component/assets/images/sunn.avif';
import visionImage2 from '../../component/assets/images/royalty.jpg';

const Vision = () => {
  const { t } = useLanguage();

  const handleContactClick = () => {
    const phoneNumber = "+33142155759";
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, '')}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="vision-section">
      <div className="vision-container">
        <div className="vision-content">
          <div className="vision-header">
            <h2 className="vision-title">{t('about.vision.title')}</h2>
          </div>
          
          <div className="vision-text-content">
            <div className="vision-main-text">
              <p className="vision-slogan">
                {t('about.vision.slogan')}
              </p>
              
              <p className="vision-subtext">
                {t('about.vision.subtext')}
              </p>
            </div>

            <div className="vision-contact-section">
              <div className="vision-cta">
                <p className="cta-question">{t('about.vision.cta_question')}</p>
                <button className="contact-button" onClick={handleContactClick}>
                  {t('about.vision.contact_button')}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="vision-images">
          <div className="vision-image-stack">
            <div className="vision-image-wrapper main-vision-wrapper">
              <img 
                src={visionImage1} 
                alt="Yacht Satisfaction Experience" 
                className="vision-big-image animate-float" 
              />
              <div className="image-caption">Satisfaction</div>
            </div>
            <div className="vision-image-wrapper overlay-vision-wrapper">
              <img 
                src={visionImage2} 
                alt="Yacht Enjoyment Experience" 
                className="vision-big-image animate-float-delay" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;