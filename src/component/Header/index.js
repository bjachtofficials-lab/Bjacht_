import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import emailjs from '@emailjs/browser';
import './style.css';
import yachtImage from '../assets/images/full yatch.jpg';

const Header = () => {
    const { t } = useLanguage();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        message: ''
    });

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id.replace('booking-', '')]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        const SERVICE_ID = 'service_j466u6h';
        const TEMPLATE_ID = 'template_c92cluf';
        const PUBLIC_KEY = '1aNQoEg2LijXvjqI2';

        const templateParams = {
            title: `Booking Request: ${formData.service || 'General Inquiry'}`,
            iname: formData.name,
            itime: new Date().toLocaleString(),
            fmessage: ` Phone: ${formData.phone || 'Not provided'}\n Service: ${formData.service || 'Not specified'}\n📅 Date: ${formData.date || 'Not specified'}\n💬 Message: ${formData.message || 'No additional message'}`,
            fname: formData.name,
            femail: formData.email
        };

        console.log('🔐 Sending Email With:');
        console.log('Service ID:', SERVICE_ID);
        console.log('Template ID:', TEMPLATE_ID);
        console.log('Public Key:', PUBLIC_KEY);

        emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
            .then((result) => {
                console.log('Email sent successfully!');
                console.log('Status:', result.status);

                setIsSubmitted(true);
                setIsLoading(false);

                setTimeout(() => {
                    setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        service: '',
                        date: '',
                        message: ''
                    });
                    setIsModalOpen(false);
                    setIsSubmitted(false);
                }, 3000);
            })
            .catch((error) => {
                console.error(' Email sending failed:', error);

                if (error.text) {
                    alert(`Email failed: ${error.text}`);
                } else {
                    alert('Email sending failed. Please try again.');
                }

                setIsLoading(false);
            });
    };

    const openModal = () => {
        setIsModalOpen(true);

        const today = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('booking-date');
        if (dateInput) dateInput.min = today;
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsSubmitted(false);
        setIsLoading(false);
    };

    return (
        <>

            <section className="hero-section">
                <div className="hero-background">
                    <img src={yachtImage} alt="Luxury Yacht on Ocean" className="hero-image" />
                    <div className="hero-overlay"></div>
                </div>

                <div className="hero-container">
                    <div className="heading-container">
                        <h1 className="main-heading">
                            <span className="heading-line heading-line-1">{t('hero.title_line1')}</span>
                            <span className="heading-line heading-line-2">{t('hero.title_line2')}</span>
                        </h1>
                    </div>

                    <div className="subheading-container">
                        <h2 className="sub-heading">{t('hero.subtitle')}</h2>
                    </div>

                    <div className="description-container">
                        <p className="description-paragraph">{t('hero.description1')}</p>
                        <p className="description-paragraph">
                            <span className="highlight-text">{t('hero.dynamic_innovative')}</span>, our young company{' '}
                            <span className="company-name">{t('hero.company_name')}</span> {t('hero.company_description')}
                        </p>
                    </div>

                    <div className="cta-container">
                        <button onClick={openModal} className="cta-button">
                            <span className="button-text">{t('hero.cta_button')}</span>
                        </button>
                    </div>
                </div>
            </section>


            {isModalOpen && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal" onClick={closeModal}>×</button>

                        {isSubmitted ? (
                            <div className="success-message">
                                <div className="success-icon">✓</div>
                                <h2 className="success-title">{t('booking_modal.success_title')}</h2>
                                <p className="success-text">{t('booking_modal.success_message')}</p>


                            </div>
                        ) : (
                            <>
                                <h2 className="modal-title">{t('booking_modal.title')}</h2>
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label htmlFor="booking-name">{t('booking_modal.name')}</label>
                                        <input type="text" id="booking-name" value={formData.name} onChange={handleInputChange} required />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="booking-email">{t('booking_modal.email')}</label>
                                        <input type="email" id="booking-email" value={formData.email} onChange={handleInputChange} required />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="booking-phone">{t('booking_modal.phone')}</label>
                                        <input type="tel" id="booking-phone" value={formData.phone} onChange={handleInputChange} />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="booking-service">{t('booking_modal.service')}</label>
                                        <select id="booking-service" value={formData.service} onChange={handleInputChange} required>
                                            <option value="">{t('booking_modal.select_service')}</option>
                                            <option value="charter">{t('booking_modal.charter')}</option>
                                            <option value="purchase">{t('booking_modal.purchase')}</option>
                                            <option value="consultation">{t('booking_modal.consultation')}</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="booking-date">{t('booking_modal.date')}</label>
                                        <input type="date" id="booking-date" value={formData.date} onChange={handleInputChange} required />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="booking-message">{t('booking_modal.message')}</label>
                                        <textarea id="booking-message" rows="3" value={formData.message} onChange={handleInputChange}></textarea>
                                    </div>

                                    <button type="submit" className="submit-btn" disabled={isLoading}>
                                        {isLoading ? 'Sending...' : t('booking_modal.submit')}
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;