import React, { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import "./style.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaUser, FaClock, FaGlobeEurope, FaPaperPlane, FaPhone, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Icon } from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const locations = t('contact.locations_list', { returnObjects: true });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      const success = Math.random() > 0.3;
      
      if (success) {
        setFormStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          message: ''
        });
      } else {
        setFormStatus('error');
      }
      
      setIsSubmitting(false);
      
      setTimeout(() => {
        setFormStatus(null);
      }, 5000);
    }, 1500);
  };

  const enhancedLocations = locations.map((loc, index) => ({
    ...loc,
    position: index === 0 ? [50.869, 4.406] : [43.552, 7.017]
  }));

  return (
    <div className="contact-wrapper">
      <div className="contact-header">
        <h1>{t('contact.title')}</h1>
        <p>{t('contact.subtitle')}</p>
        <div className="header-divider">
          <div className="divider-line"></div>
          <FaGlobeEurope className="divider-icon" />
          <div className="divider-line"></div>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-left">
          <div className="contact-left-content">
            <h2><FaMapMarkerAlt className="section-icon" /> {t('contact.locations')}</h2>
            
            <div className="map-container">
              <MapContainer 
                center={[47.5, 3.5]} 
                zoom={5} 
                scrollWheelZoom={false}
                className="contact-map"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {enhancedLocations.map(location => (
                  <Marker 
                    key={location.id} 
                    position={location.position}
                    icon={customIcon}
                  >
                    <Popup>
                      <div className="map-popup">
                        <h4>{location.name}</h4>
                        <p>{location.address}</p>
                        {location.contact_person && <p><strong>Contact:</strong> {location.contact_person}</p>}
                        <p>
                          <strong>Phone:</strong>{" "}
                          <a 
                            href={`tel:${location.phone.replace(/[\s\(\)\-]/g, '')}`}
                            className="call-link"
                          >
                            {location.phone}
                          </a>
                        </p>
                        {location.email && (
                          <p>
                            <strong>Email:</strong>{" "}
                            <a 
                              href={`mailto:${location.email}`}
                              className="email-link"
                            >
                              {location.email}
                            </a>
                          </p>
                        )}
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>

            <div className="contact-cards">
              {enhancedLocations.map((location) => (
                <div className="contact-card" key={location.id}>
                  <div className="card-header">
                    <FaMapMarkerAlt className="card-icon" />
                    <h3>{location.name}</h3>
                  </div>
                  <div className="card-body">
                    <p className="card-address">{location.address}</p>
                    {location.contact_person && (
                      <div className="contact-line">
                        <FaUser className="line-icon" />
                        <span className="contact-info"><strong>{location.contact_person}</strong></span>
                      </div>
                    )}
                    <div className="contact-line">
                      <FaPhoneAlt className="line-icon" />
                      <a 
                        href={`tel:${location.phone.replace(/[\s\(\)\-]/g, '')}`}
                        className="contact-info phone-link"
                        title="Click to call"
                      >
                        {location.phone}
                        <FaPhone className="call-icon-small" />
                      </a>
                    </div>
                    {location.email && (
                      <div className="contact-line">
                        <FaEnvelope className="line-icon" />
                        <a 
                          href={`mailto:${location.email}`}
                          className="contact-info email-link"
                        >
                          {location.email}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-details">
              <div className="detail-block">
                <div className="detail-icon-wrapper">
                  <FaPhoneAlt className="detail-icon" />
                </div>
                <div className="detail-content">
                  <h4>{t('contact.direct_phone')}</h4>
                  <a 
                    href="tel:+32465107384"
                    className="contact-info phone-link-large"
                    title="Click to call"
                  >
                    +32 4 65 10 73 84
                    <FaPhone className="call-icon" />
                  </a>
                </div>
              </div>
              
              <div className="detail-block">
                <div className="detail-icon-wrapper">
                  <FaEnvelope className="detail-icon" />
                </div>
                <div className="detail-content">
                  <h4>{t('contact.general_email')}</h4>
                  <a 
                    href="mailto:hello@bjacht.com"
                    className="contact-info email-link-large"
                  >
                    hello@bjacht.com
                  </a>
                </div>
              </div>
            </div>

            <div className="opening-hours">
              <div className="hours-header">
                <FaClock className="hours-icon" />
                <h3>{t('contact.opening_hours')}</h3>
              </div>
              <div className="hours-grid">
                <div className="hours-day">{t('contact.hours.mon_thu')}</div>
                <div className="hours-time closed">{t('contact.hours_closed')}</div>
                
                <div className="hours-day">{t('contact.hours.tue_wed')}</div>
                <div className="hours-time">{t('contact.hours_tue_wed_time')}</div>
                
                <div className="hours-day">{t('contact.hours.friday')}</div>
                <div className="hours-time">{t('contact.hours_friday_time')}</div>
                
                <div className="hours-day">{t('contact.hours.saturday')}</div>
                <div className="hours-time">{t('contact.hours_saturday_time')}</div>
                
                <div className="hours-day">{t('contact.hours.sunday')}</div>
                <div className="hours-time">{t('contact.hours_sunday_time')}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <div className="form-header">
            <h2><FaPaperPlane className="section-icon" /> {t('contact.write_to_us')}</h2>
            <p className="form-subtitle">{t('contact.form_subtitle')}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">{t('contact.first_name')}</label>
                <input 
                  type="text" 
                  id="firstName"
                  name="firstName"
                  placeholder={t('contact.first_name').replace(' *', '')} 
                  required 
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">{t('contact.last_name')}</label>
                <input 
                  type="text" 
                  id="lastName"
                  name="lastName"
                  placeholder={t('contact.last_name').replace(' *', '')} 
                  required 
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">{t('contact.email')}</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  placeholder={t('contact.email').replace(' *', '')} 
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">{t('contact.phone')}</label>
                <input 
                  type="text" 
                  id="phone"
                  name="phone"
                  placeholder={t('contact.phone').replace(' *', '')} 
                  required 
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">{t('contact.message')}</label>
              <textarea 
                id="message"
                name="message"
                placeholder={t('contact.message_placeholder')} 
                required
                rows="5"
                value={formData.message}
                onChange={handleInputChange}
              ></textarea>
            </div>
            
            <div className="form-footer">
              <p className="required-note">{t('contact.required_note')}</p>
              <button 
                type="submit" 
                className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    {t('contact.sending')}
                  </>
                ) : (
                  <>
                    {t('contact.send_message')}
                    <FaPaperPlane className="btn-icon" />
                  </>
                )}
              </button>
            </div>
          </form>

          {formStatus === 'success' && (
            <div className="status-message success-msg">
              <FaCheckCircle className="message-icon success" />
              <div className="message-content">
                <h4>{t('contact.success_title')}</h4>
                <p>{t('contact.success_message')}</p>
              </div>
            </div>
          )}
          
          {formStatus === 'error' && (
            <div className="status-message error-msg">
              <FaExclamationCircle className="message-icon error" />
              <div className="message-content">
                <h4>{t('contact.error_title')}</h4>
                <p>{t('contact.error_message')}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Contact;