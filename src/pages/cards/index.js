import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './style.css';
import img1 from '../../component/assets/images/Alfamarine.jpg';
import img2 from '../../component/assets/images/bebrrooooo.jpg';
import img3 from '../../component/assets/images/azmitooo.jpg';
import img4 from '../../component/assets/images/Sunreeffff.jpg';
import img5 from '../../component/assets/images/Sunreef.webp';
import img6 from '../../component/assets/images/Orlinskiiiiii.jpg';
import img7 from '../../component/assets/images/SanLorenzo.jpg';
import img8 from '../../component/assets/images/Buehler.jpg';
import img9 from '../../component/assets/images/Rivieraaaa.jpg';

const YachtCards = () => {
  const { t } = useLanguage();

  const yachts = [
    {
      id: 1,
      name: t('yacht_cards.yachts.0.name'),
      price: t('yacht_cards.yachts.0.price'),
      image: img1
    },
    {
      id: 2,
      name: t('yacht_cards.yachts.1.name'),
      price: t('yacht_cards.yachts.1.price'),
      image: img2
    },
    {
      id: 3,
      name: t('yacht_cards.yachts.2.name'),
      price: t('yacht_cards.yachts.2.price'),
      image: img3
    },
    {
      id: 4,
      name: t('yacht_cards.yachts.3.name'),
      price: t('yacht_cards.yachts.3.price'),
      image: img4
    },
    {
      id: 5,
      name: t('yacht_cards.yachts.4.name'),
      price: t('yacht_cards.yachts.4.price'),
      image: img5
    },
    {
      id: 6,
      name: t('yacht_cards.yachts.5.name'),
      price: t('yacht_cards.yachts.5.price'),
      image: img6
    },
    {
      id: 7,
      name: t('yacht_cards.yachts.6.name'),
      price: t('yacht_cards.yachts.6.price'),
      image: img7
    },
    {
      id: 8,
      name: t('yacht_cards.yachts.7.name'),
      price: t('yacht_cards.yachts.7.price'),
      image: img8
    },
    {
      id: 9,
      name: t('yacht_cards.yachts.8.name'),
      price: t('yacht_cards.yachts.8.price'),
      image: img9
    }
  ];

  const handleButtonClick = (yachtName) => {
    const phoneNumber = "1234567890";
    const message = `Hello! I'm interested in the ${yachtName}. Can you provide more information?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="yacht-cards-wrapper">
      <div className="yacht-cards-container">
        <h2 className="yacht-section-heading">
          {t('yacht_cards.title')}
        </h2>
        
        <div className="yacht-cards-layout">
          {yachts.map((yacht) => (
            <div className="yacht-single-card" key={yacht.id}>
              <div className="yacht-card-img">
                <img src={yacht.image} alt={yacht.name} />
              </div>
              
              <div className="yacht-card-body">
                <h3 className="yacht-card-title">{yacht.name}</h3>
                <div className="yacht-card-price">{yacht.price}</div>
                
                <button 
                  className="yacht-inquiry-btn"
                  onClick={() => handleButtonClick(yacht.name)}
                >
                  {t('yacht_cards.make_inquiry')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default YachtCards;