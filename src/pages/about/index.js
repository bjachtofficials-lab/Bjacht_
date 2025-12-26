import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import yachtImage from '../../component/assets/images/inside yatch.jpg';
import './style.css';

const AboutPage = () => {
  const { t, isRTL } = useLanguage();
  const textRef = useRef(null);
  const imageRef = useRef(null);
  const firstParaRef = useRef(null);
  const secondParaRef = useRef(null);
  const thirdParaRef = useRef(null);
  const companyNameRef = useRef(null);

  useEffect(() => {
    const elements = [
      { ref: textRef, delay: 0 },
      { ref: imageRef, delay: 300 },
      { ref: firstParaRef, delay: 100 },
      { ref: secondParaRef, delay: 400 },
      { ref: thirdParaRef, delay: 700 },
      { ref: companyNameRef, delay: 0 }
    ];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, entry.target.dataset.delay || 0);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach(({ ref, delay }) => {
      if (ref.current) {
        ref.current.dataset.delay = delay;
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`about-page ${isRTL ? 'rtl' : ''}`}>
      <div className="about-container">
        <div className="about-content-wrapper">
          <div className="about-text-content" ref={textRef}>
            <div className="about-header">
              <h1 className="company-name bjacht-text" ref={companyNameRef}>
                {t('about.company_name')}
              </h1>
              <div className="founded-info">
                <span className="founded-year">2020</span>
                <span className="founded-text">{t('about.established')}</span>
              </div>
            </div>
            
            <div className="about-text">
              <p className="intro-text" ref={firstParaRef}>
                {t('about.founded_text')}
              </p>
              
              <p className="main-text" ref={secondParaRef}>
                {t('about.main_text')}
              </p>
              
              <p className="expansion-text" ref={thirdParaRef}>
                {t('about.expansion_text')}
              </p>
            </div>
          </div>
          
          <div className="about-image-content" ref={imageRef}>
            <div className="image-container">
              <div className="main-image">
                <img 
                  src={yachtImage} 
                  alt="Luxury Yacht Interior" 
                  className="yacht-real-image"
                />
                <div className="image-overlay"></div>
                <div className="image-shine"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;