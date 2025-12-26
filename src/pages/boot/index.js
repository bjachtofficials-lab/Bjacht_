import React, { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import "./style.css";
import boatDebutImg from "../../component/assets/images/Sailing Yacht.webp";
import marineTechImg from "../../component/assets/images/Sunreeffff.jpg";
import watersportsImg from "../../component/assets/images/Azimut.jpg";

function BootHolland() {
  const { t } = useLanguage();
  const [showDetails, setShowDetails] = useState(false);

  const bootDetails = t('boot_holland.details', { returnObjects: true });

  const detailImages = [boatDebutImg, marineTechImg, watersportsImg];

  return (
    <section className="boot-section">
      <div className="water-ripples">
        {[...Array(8)].map((_, i) => (
          <div 
            key={i} 
            className="ripple"
            style={{
              animationDelay: `${i * 1.5}s`,
              width: `${300 + i * 100}px`,
              height: `${300 + i * 100}px`
            }}
          ></div>
        ))}
      </div>

      <div className="water-drops">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i} 
            className="drop"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
              width: `${6 + Math.random() * 8}px`,
              height: `${6 + Math.random() * 8}px`
            }}
          ></div>
        ))}
      </div>

      <div className="boot-content">
        <div className="boot-header">
          <h1 className="boot-title">
            <span className="boot-text">{t('boot_holland.title').split(' ')[0]}</span>
            <span className="holland-text">{t('boot_holland.title').split(' ')[1] || ''}</span>
            <div className="title-underline"></div>
          </h1>
          
          <div className="date-badge">
            <span className="date-text">{t('boot_holland.subtitle')}</span>
          </div>
        </div>

        <div className="boot-main">
          <div className="intro-section">
            <div className="content-block">
              <h2 className="section-title">{t('boot_holland.experience_start')}</h2>
              <p className="section-text">
                {t('boot_holland.experience_text')}
              </p>
            </div>
            
            <div className="content-block">
              <h2 className="section-title">{t('boot_holland.love_water_sports')}</h2>
              <p className="section-text">
                {t('boot_holland.love_text')}
              </p>
            </div>

            <div className="content-block">
              <h2 className="section-title">{t('boot_holland.innovation_inspiration')}</h2>
              <p className="section-text">
                {t('boot_holland.innovation_text')}
              </p>
            </div>
          </div>

          <button
            className="discover-btn"
            onClick={() => setShowDetails(!showDetails)}
          >
            <span className="btn-text">{showDetails ? t('boot_holland.show_less') : t('boot_holland.discover_more')}</span>
            <div className="btn-icon">
              <div className="btn-arrow"></div>
            </div>
          </button>
        </div>

        <div className={`boot-cards-container ${showDetails ? 'visible' : ''}`}>
          {bootDetails.map((detail, index) => (
            <div 
              key={detail.id || index}
              className="boot-card"
              style={{ 
                animationDelay: `${index * 0.15}s`,
              }}
            >
              <div className="card-image-container">
                <img
                  src={detailImages[index]}
                  alt={detail.title}
                  className="card-image"
                />
              </div>
              
              <div className="card-content">
                <div className="card-header">
                  <div className="card-number">0{detail.id || index + 1}</div>
                  <div className="card-highlight">{detail.highlight}</div>
                </div>
                
                <h3 className="card-title">{detail.title}</h3>
                <p className="card-description">{detail.description}</p>
                
                <div className="card-details">
                  <div className="detail-item">
                    <div className="detail-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <p className="card-location">{detail.location}</p>
                  </div>
                  <div className="detail-item">
                    <div className="detail-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                    </div>
                    <p className="card-date">{detail.date}</p>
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

export default BootHolland;