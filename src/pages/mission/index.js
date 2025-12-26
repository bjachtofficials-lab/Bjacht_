import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './style.css';
import yachtImage from '../../component/assets/images/freee.jpeg';
import teamImage from '../../component/assets/images/debss.jpg';

const Mission = () => {
  const { t } = useLanguage();

  return (
    <section className="mission-section">
      <div className="mission-container">
        <div className="mission-images">
          <div className="big-image-stack">
            <div className="image-wrapper main-img-wrapper">
              <img 
                src={yachtImage} 
                alt="Luxury Yacht" 
                className="big-image animate-float" 
              />
            </div>
            <div className="image-wrapper overlay-img-wrapper">
              <img 
                src={teamImage} 
                alt="Team" 
                className="big-image animate-float-delay" 
              />
            </div>
          </div>
        </div>
        
        <div className="mission-content">
          <div className="mission-header">
            <h2 className="mission-title">{t('about.mission.title')}</h2>
          </div>
          
          <div className="mission-text-content">
            <p className="mission-text">
              {t('about.mission.paragraph1')}
            </p>
            
            <p className="mission-text">
              {t('about.mission.paragraph2')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;