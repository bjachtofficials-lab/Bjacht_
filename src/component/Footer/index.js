import React, { useState } from 'react';
import './style.css';
import logo from '../assets/images/logoooooooo.png';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaTiktok } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { useLanguage } from '../../contexts/LanguageContext';

const Footer = () => {
  const { t, isRTL } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);
  const [showYouTubeSubscribe, setShowYouTubeSubscribe] = useState(false);

  const handleNavigation = (page) => {
    console.log(`Navigating to ${page}`);
    
    const pageUrls = {
      home: '/',
      about: '/about',
      purchase: '/purchase',
      rental: '/rental',
      events: '/events',
      careers: '/careers',
      contact: '/contact'
    };
    
    if (pageUrls[page]) {
      window.location.href = pageUrls[page];
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setSubscriptionStatus('error');
      return;
    }

    setSubscriptionStatus('success');
    setShowYouTubeSubscribe(true);
    
    setTimeout(() => {
      setSubscriptionStatus(null);
      setShowYouTubeSubscribe(false);
    }, 10000);
  };

  const handleYouTubeSubscribe = () => {
    window.open('https://www.youtube.com/@bjachtmedia9225?sub_confirmation=1', '_blank');
    setShowYouTubeSubscribe(false);
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const title = 'BJACHT - Premium Yachting Services';
    
    switch(platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        break;
      default:
        break;
    }
  };

  return (
    <footer className="footer" style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
      <div className="footer-top-line"></div>
      
      <div className="footer-content">
        <div className="newsletter-box-big">
          <div className="newsletter-content-big">
            <div className="newsletter-logo-big">
              <img src={logo} alt="Company Logo" className="big-logo" />
            </div>
            
            <div className="newsletter-form-section-big">
              <h3 className="newsletter-title-big">{t('footer.newsletter_title')}</h3>
              <p className="newsletter-description">
                {t('footer.newsletter_description')}
              </p>
              <form onSubmit={handleSubscribe} className="newsletter-form-big">
                <input 
                  type="email" 
                  placeholder={t('footer.newsletter_placeholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="newsletter-input-big"
                />
                <button type="submit" className="subscribe-btn-big">
                  {t('footer.newsletter_button')}
                </button>
              </form>
              
              <div className="newsletter-messages-big">
                {subscriptionStatus === 'success' && (
                  <div className="success-container">
                    <p className="success-message-big">{t('footer.newsletter_success')}</p>
                    
                    {showYouTubeSubscribe && (
                      <div className="youtube-subscribe-option">
                        <p className="youtube-invite">
                          {t('footer.youtube_invite')}
                        </p>
                        <button 
                          onClick={handleYouTubeSubscribe}
                          className="youtube-subscribe-btn"
                        >
                          <FaYoutube className="youtube-icon" />
                          {t('footer.youtube_button')}
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {subscriptionStatus === 'error' && (
                  <p className="error-message-big">{t('footer.newsletter_error')}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="footer-columns">
          <div className="column">
            <h4>{t('footer.quick_links')}</h4>
            <ul>
              <li onClick={() => handleNavigation('home')} className="nav-link">
                {t('footer.home')}
              </li>
              <li onClick={() => handleNavigation('about')} className="nav-link">
                {t('footer.about')}
              </li>
              <li onClick={() => handleNavigation('purchase')} className="nav-link">
                {t('footer.purchase')}
              </li>
              <li onClick={() => handleNavigation('rental')} className="nav-link">
                {t('footer.rental')}
              </li>
            </ul>
          </div>
          
          <div className="column">
            <h4>{t('footer.company')}</h4>
            <ul>
              <li onClick={() => handleNavigation('events')} className="nav-link">
                {t('footer.events')}
              </li>
              <li onClick={() => handleNavigation('careers')} className="nav-link">
                {t('footer.job_offer')}
              </li>
              <li onClick={() => handleNavigation('contact')} className="nav-link">
                {t('footer.contact')}
              </li>
            </ul>
          </div>
          
          <div className="column follow-us-column">
            <h4>{t('footer.follow_us')}</h4>
            <div className="social-icons">
              {/* تمام 6 آئیکنز ایک ہی لائن میں */}
              <a href="https://www.facebook.com/Bjacht" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaFacebookF />
              </a>
              <a href="https://www.instagram.com/kadhembe" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/in/kadhem-belarbi" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaLinkedinIn />
              </a>
              <a href="https://www.youtube.com/@bjachtmedia9225" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaYoutube />
              </a>
              <a href="https://www.tiktok.com/@bjacht" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaTiktok />
              </a>
              <a href="https://twitter.com/BJACHT" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaXTwitter />
              </a>
            </div>
          </div>
        </div>

        <div className="company-details">
          <div className="bank-info">
            <p><strong>BE50 3632 3084 8118</strong> - <strong>BIC: BMPBBEBBVOD</strong></p>
            <p><strong>VAT: BE0640.909.781</strong></p>
            <p><strong>EORI: BE0640909781</strong></p>
          </div>
          
          <div className="membership-info">
            <p>{t('footer.member_nautibel')}</p>
            <p>{t('footer.bizz_online')}</p>
          </div>

          <div className="share-section">
            <p className="share-title">{t('footer.share_by')}</p>
            <div className="share-icons">
              <button onClick={() => handleShare('facebook')} className="share-icon">
                <FaFacebookF />
              </button>
              <button onClick={() => handleShare('twitter')} className="share-icon">
                <FaXTwitter />
              </button>
              <a href="https://www.youtube.com/@bjachtmedia9225?sub_confirmation=1" target="_blank" rel="noopener noreferrer" className="share-icon">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
};

export default Footer;