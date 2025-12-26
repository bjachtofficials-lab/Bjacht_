import React, { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import "./style.css";
import monacoImage from "../../component/assets/images/Orlinskiiiiii.jpg";
import cannesImage from "../../component/assets/images/Babro.png";
import rivieraImage from "../../component/assets/images/Rivieraaaa.jpg";

function Events() {
  const { t } = useLanguage();
  const [showFestivals, setShowFestivals] = useState(false);

  const festivals = t('events.festivals', { returnObjects: true });

  const festivalImages = [monacoImage, cannesImage, rivieraImage];

  return (
    <section className="events-section">
      <div className="white-animation-container">
        <div className="white-dots">
          {[...Array(30)].map((_, i) => (
            <div 
              key={i} 
              className="white-dot"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            ></div>
          ))}
        </div>
        
        <div className="white-lines">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i} 
              className="white-line"
              style={{
                left: `${10 + i * 10}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${20 + i * 2}s`
              }}
            ></div>
          ))}
        </div>
        
        <div className="white-rings">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="white-ring"
              style={{
                width: `${200 + i * 100}px`,
                height: `${200 + i * 100}px`,
                animationDelay: `${i * 0.5}s`
              }}
            ></div>
          ))}
        </div>
      </div>
      
      <div className="events-content">
        <h2 className="section-title">
          <span className="title-text">{t('events.title')}</span>
          <div className="title-line"></div>
        </h2>

        <div className="event-main-content">
          <h3 className="event-main-title">{t('events.main_title')}</h3>
          <p className="event-date">{t('events.date')}</p>
          
          <div className="event-text-wrapper">
            <p className="event-text">
              {t('events.description1')}
            </p>
            <p className="event-text">
              {t('events.description2')}
            </p>
          </div>

          <button
            className="discover-btn"
            onClick={() => setShowFestivals(!showFestivals)}
          >
            <span>{showFestivals ? t('events.hide_events') : t('events.view_events')}</span>
            <div className="btn-icon">
              <div className="btn-arrow"></div>
            </div>
          </button>
        </div>

        <div className={`festival-cards-container ${showFestivals ? "active" : ""}`}>
          {festivals.map((festival, index) => (
            <div 
              key={festival.id || index} 
              className="festival-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="festival-image-container">
                <img
                  src={festivalImages[index]}
                  alt={festival.title}
                  className="festival-image"
                />
              </div>
              
              <div className="festival-content">
                <div className="festival-header">
                  <div className="festival-number">0{index + 1}</div>
                  <h4>{festival.title}</h4>
                </div>
                
                <p className="festival-description">{festival.description}</p>
                <div className="festival-details">
                  <div className="detail-item">
                    <div className="detail-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#4da6ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <p className="festival-date">{festival.date}</p>
                  </div>
                  <div className="detail-item">
                    <div className="detail-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="#4da6ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#4da6ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <p className="festival-location">{festival.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Events;