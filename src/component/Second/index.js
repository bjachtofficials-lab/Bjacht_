import React, { useState } from 'react';
import './style.css';
import yachtSaleImage from '../assets/images/yatccchhhh.webp';
import yachtRentImage from '../assets/images/under yatch.jpg';

import saleBoat1 from '../assets/images/Alfamarine.jpg';
import saleBoat2 from '../assets/images/Babro.png';
import saleBoat3 from '../assets/images/Sunreef.webp';
import saleBoat4 from '../assets/images/SanLorenzo.jpg';
import saleBoat5 from '../assets/images/Riviera.jpeg';
import saleBoat6 from '../assets/images/Azimut.jpg';

import rentBoat1 from '../assets/images/Luxury Catamaran.webp';
import rentBoat2 from '../assets/images/devplovinggg.webp';
import rentBoat3 from '../assets/images/Sailing Yacht.webp';
import rentBoat4 from '../assets/images/Superyacht.webp';
import rentBoat5 from '../assets/images/Fishing Boat.jpg';
import rentBoat6 from '../assets/images/Speedboat.webp';

import { useLanguage } from '../../contexts/LanguageContext';

import { FaWhatsapp, FaDownload, FaFilePdf } from 'react-icons/fa';

const saleBoatImages = [
  saleBoat1,
  saleBoat2,
  saleBoat3,
  saleBoat4,
  saleBoat5,
  saleBoat6,
];

const rentBoatImages = [
  rentBoat1,
  rentBoat2,
  rentBoat3,
  rentBoat4,
  rentBoat5,
  rentBoat6,
];

const WHATSAPP_NUMBER = '+32493750086';

const Index = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('sale');
  const [selectedYacht, setSelectedYacht] = useState(null);
  
  const { t } = useLanguage();

  const boatsForSale = [
    {
      id: 1,
      nameKey: "yachts.boat_names.sale.alfamarine", 
      price: "€3,900,056",
      specs: ["140ft", "8 Guests", "6 Cabins", "2022"],
      descriptionKey: "yachts.sale.alfamarine_description",
      image: saleBoatImages[0],
      pdf: "/pdfs/alfamarine.pdf",
      features: [
        "yachts.features.jacuzzi",
        "yachts.features.beach_club",
        "yachts.features.entertainment_system",
        "yachts.features.water_sports"
      ]
    },
    {
      id: 2,
      nameKey: "yachts.boat_names.sale.babro", 
      price: "€1,850,000",
      specs: ["55ft", "6 Guests", "3 Cabins", "2021"],
      descriptionKey: "yachts.sale.babro_description",
      image: saleBoatImages[1],
      pdf: "/pdfs/babro.pdf",
      features: [
        "yachts.features.flybridge_wet_bar",
        "yachts.features.master_cabin",
        "yachts.features.air_conditioning",
        "yachts.features.swimming_platform"
      ]
    },
    {
      id: 3,
      nameKey: "yachts.boat_names.sale.sunreef", 
      price: "€4,200,000",
      specs: ["80ft", "12 Guests", "6 Cabins", "2023"],
      descriptionKey: "yachts.sale.sunreef_description",
      image: saleBoatImages[2],
      pdf: "/pdfs/sunreef.pdf",
      features: [
        "yachts.features.eco_friendly",
        "yachts.features.solar_panels",
        "yachts.features.spacious_flybridge",
        "yachts.features.luxury_interiors"
      ]
    },
    {
      id: 4,
      nameKey: "yachts.boat_names.sale.sanlorenzo", 
      price: "€29,900,000",
      specs: ["164ft", "12 Guests", "8 Cabins", "2022"],
      descriptionKey: "yachts.sale.sanlorenzo_description",
      image: saleBoatImages[3],
      pdf: "/pdfs/sanlorenzo.pdf",
      features: [
        "yachts.features.helipad",
        "yachts.features.cinema_room",
        "yachts.features.spa_sauna",
        "yachts.features.beach_club"
      ]
    },
    {
      id: 5,
      nameKey: "yachts.boat_names.sale.riviera", 
      price: "€875,000",
      specs: ["50ft", "8 Guests", "3 Cabins", "2021"],
      descriptionKey: "yachts.sale.riviera_description",
      image: saleBoatImages[4],
      pdf: "/pdfs/riviera.pdf",
      features: [
        "yachts.features.ips_propulsion",
        "yachts.features.hardtop_sunroof",
        "yachts.features.cockpit_barbecue",
        "yachts.features.water_sports_locker"
      ]
    },
    {
      id: 6,
      nameKey: "yachts.boat_names.sale.azimut", 
      price: "€2,450,000",
      specs: ["70ft", "10 Guests", "4 Cabins", "2020"],
      descriptionKey: "yachts.sale.azimut_description",
      image: saleBoatImages[5],
      pdf: "/pdfs/azimut.pdf",
      features: [
        "yachts.features.skydeck_bar",
        "yachts.features.master_suite_office",
        "yachts.features.hydraulic_swim_platform",
        "yachts.features.stabilizers_anchor"
      ]
    }
  ];

  const boatsForRent = [
    {
      id: 1,
      nameKey: "yachts.boat_names.rent.catamaran", 
      price: "€2,500/day",
      specs: ["40ft", "8 Guests", "4 Cabins", "yachts.specs.daily"],
      descriptionKey: "yachts.rent.catamaran_description",
      image: rentBoatImages[0],
      pdf: "/pdfs/catamaran.pdf",
      features: [
        "yachts.features.flybridge_seating",
        "yachts.features.full_galley",
        "yachts.features.air_conditioning",
        "yachts.features.swimming_platform"
      ]
    },
    {
      id: 2,
      nameKey: "yachts.boat_names.rent.motor_yacht", 
      price: "€4,500/day",
      specs: ["60ft", "10 Guests", "5 Cabins", "yachts.specs.weekly"],
      descriptionKey: "yachts.rent.motor_yacht_description",
      image: rentBoatImages[1],
      pdf: "/pdfs/motor_yacht.pdf",
      features: [
        "yachts.features.open_plan_deck",
        "yachts.features.electric_sunroof",
        "yachts.features.master_stateroom",
        "yachts.features.hydraulic_swim_platform"
      ]
    },
    {
      id: 3,
      nameKey: "yachts.boat_names.rent.sailing_yacht", 
      price: "€1,800/day",
      specs: ["45ft", "6 Guests", "3 Cabins", "yachts.specs.daily"],
      descriptionKey: "yachts.rent.sailing_yacht_description",
      image: rentBoatImages[2],
      pdf: "/pdfs/sailing_yacht.pdf",
      features: [
        "yachts.features.batten_mainsail",
        "yachts.features.furling_genoa",
        "yachts.features.swim_ladder",
        "yachts.features.cockpit_table"
      ]
    },
    {
      id: 4,
      nameKey: "yachts.boat_names.rent.superyacht", 
      price: "€15,000/day",
      specs: ["100ft", "12 Guests", "6 Cabins", "yachts.specs.weekly"],
      descriptionKey: "yachts.rent.superyacht_description",
      image: rentBoatImages[3],
      pdf: "/pdfs/superyacht.pdf",
      features: [
        "yachts.features.jacuzzi_deck",
        "yachts.features.gym_equipment",
        "yachts.features.cinema_room",
        "yachts.features.beach_club"
      ]
    },
    {
      id: 5,
      nameKey: "yachts.boat_names.rent.fishing_boat", 
      price: "€900/day",
      specs: ["35ft", "4 Guests", "1 Cabin", "yachts.specs.daily"],
      descriptionKey: "yachts.rent.fishing_boat_description",
      image: rentBoatImages[4],
      pdf: "/pdfs/fishing_boat.pdf",
      features: [
        "yachts.features.tuna_tower",
        "yachts.features.live_bait_well",
        "yachts.features.fish_finder",
        "yachts.features.outriggers"
      ]
    },
    {
      id: 6,
      nameKey: "yachts.boat_names.rent.speedboat",
      price: "€650/day",
      specs: ["28ft", "6 Guests", "yachts.specs.day_use", "yachts.specs.half_day"],
      descriptionKey: "yachts.rent.speedboat_description",
      image: rentBoatImages[5],
      pdf: "/pdfs/speedboat.pdf",
      features: [
        "yachts.features.bimini_top",
        "yachts.features.swimming_platform",
        "yachts.features.bluetooth_stereo",
        "yachts.features.cooler"
      ]
    }
  ];

  const getSpecValue = (spec) => {
    if (typeof spec === 'string' && spec.includes('.')) {
      return t(spec);
    }
    return spec;
  };

  const getTranslatedValue = (key, fallback = '') => {
    const translated = t(key);
    if (translated === key) {
      return fallback;
    }
    return translated;
  };

  const handleYachtDetails = (yacht, type) => {
    setSelectedYacht({ ...yacht, type });
  };

  const closeYachtDetails = () => {
    setSelectedYacht(null);
  };

  const handleDownloadPDF = (pdfUrl, yachtName) => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `${yachtName}_specifications.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleWhatsAppClick = (yachtName, type) => {
    const message = `Hello, I'm interested in the ${yachtName} ${type === 'sale' ? 'for sale' : 'for charter'}. Please send me more information.`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const YachtDetailModal = () => {
    if (!selectedYacht) return null;

    const yacht = selectedYacht;

    return (
      <div className="yacht-detail-modal-overlay" onClick={closeYachtDetails}>
        <div className="yacht-detail-modal" onClick={(e) => e.stopPropagation()}>
          <button className="close-modal-btn" onClick={closeYachtDetails}>×</button>
          
          <div className="yacht-detail-header">
            <h2>{getTranslatedValue(yacht.nameKey)}</h2>
            <div className="yacht-type-badge">
              {yacht.type === 'sale' 
                ? t('yachts.status.for_sale')
                : t('yachts.status.for_rent')
              }
            </div>
          </div>

          <div className="yacht-detail-content">
            <div className="main-yacht-image">
              <img src={yacht.image} alt={getTranslatedValue(yacht.nameKey)} />
            </div>

            <div className="yacht-info-section">
              <div className="price-section">
                <h3 className="price">{yacht.price}</h3>
                {yacht.type === 'rent' && (
                  <p className="charter-note">{t('yachts.rent.price_per_day')}</p>
                )}
              </div>

              <div className="key-specs">
                <h4>{t('yachts.details.specifications')}</h4>
                <div className="specs-grid">
                  <div className="spec-item">
                    <span className="spec-label">{t('yachts.specs.length')}</span>
                    <span className="spec-value">{yacht.specs[0]}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">{t('yachts.specs.guests')}</span>
                    <span className="spec-value">{yacht.specs[1]}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">
                      {yacht.specs[2] === "1 Cabin" 
                        ? t('yachts.specs.cabin') 
                        : t('yachts.specs.cabins')
                      }
                    </span>
                    <span className="spec-value">{yacht.specs[2]}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">
                      {yacht.type === 'sale' 
                        ? t('yachts.specs.year')
                        : t('yachts.details.charter')
                      }
                    </span>
                    <span className="spec-value">{getSpecValue(yacht.specs[3])}</span>
                  </div>
                </div>
              </div>

              <div className="description-section">
                <h4>{t('yachts.details.description')}</h4>
                <p>{getTranslatedValue(yacht.descriptionKey)}</p>
              </div>

              {yacht.features && (
                <div className="features-section">
                  <h4>{t('yachts.details.features')}</h4>
                  <ul className="features-list">
                    {yacht.features.map((featureKey, index) => (
                      <li key={index}>{t(featureKey)}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="action-buttons-section">
                <button 
                  className="download-btn"
                  onClick={() => handleDownloadPDF(yacht.pdf, getTranslatedValue(yacht.nameKey))}
                >
                  <FaFilePdf /> PDF
                </button>
                
                <div className="whatsapp-section">
                  <button 
                    className="whatsapp-btn"
                    onClick={() => handleWhatsAppClick(getTranslatedValue(yacht.nameKey), yacht.type)}
                  >
                    <FaWhatsapp /> Contact
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container">
      <section className="yachts-section">
        <div className="yachts-content">
          <div className="tag-line">
            <span className="tag">{t('yachts.sale.tag')}</span>
            <div className="divider"></div>
          </div>
          
          <h1 className="title">{t('yachts.sale.title')}</h1>
          
          <p className="description">
            {t('yachts.sale.description')}
          </p>
          
          <button className="action-btn" onClick={() => {
            setShowModal(true);
            setModalType('sale');
          }}>
            {t('yachts.sale.discover')}
          </button>
        </div>
        
        <div className="yachts-image">
          <img 
            src={yachtSaleImage} 
            alt={t('yachts.sale.tag')}
          />
        </div>
      </section>

      <section className="rent-section">
        <div className="rent-image">
          <img 
            src={yachtRentImage} 
            alt={t('yachts.rent.tag')}
          />
        </div>
        
        <div className="rent-content">
          <div className="tag-line">
            <span className="tag">{t('yachts.rent.tag')}</span>
            <div className="divider"></div>
          </div>
          
          <h2 className="title">{t('yachts.rent.title')}</h2>
          
          <p className="description">
            {t('yachts.rent.description')}
          </p>
          
          <button className="action-btn" onClick={() => {
            setShowModal(true);
            setModalType('rent');
          }}>
            {t('yachts.rent.discover')}
          </button>
        </div>
      </section>

      {showModal && (
        <div className="popup-overlay" onClick={() => setShowModal(false)}>
          <div className="popup-container" onClick={(e) => e.stopPropagation()}>
            <div className="popup-title-section">
              <h2>
                {modalType === 'sale' 
                  ? t('yachts.sale.modal_title')
                  : t('yachts.rent.modal_title')
                }
              </h2>
              <button className="popup-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            
            <div className="boats-grid-container">
              <div className="boats-grid">
                {(modalType === 'sale' ? boatsForSale : boatsForRent).map((boat) => (
                  <div 
                    key={boat.id} 
                    className="boat-item"
                    onClick={() => handleYachtDetails(boat, modalType)}
                  >
                    <div className="boat-image-wrapper">
                      <img 
                        src={boat.image} 
                        alt={getTranslatedValue(boat.nameKey)}
                        className="boat-image-content"
                      />
                      <div className="boat-tag">
                        {modalType === 'sale' 
                          ? t('yachts.status.for_sale')
                          : t('yachts.status.for_rent')
                        }
                      </div>
                    </div>
                    
                    <div className="boat-info">
                      <h4 className="boat-title">
                        {getTranslatedValue(boat.nameKey, `Yacht ${boat.id}`)}
                      </h4>
                      
                      <div className="boat-specs">
                        <div className="spec-box">
                          <div className="spec-main">{getSpecValue(boat.specs[0])}</div>
                          <div className="spec-sub">{t('yachts.specs.length')}</div>
                        </div>
                        <div className="spec-box">
                          <div className="spec-main">{getSpecValue(boat.specs[1])}</div>
                          <div className="spec-sub">{t('yachts.specs.guests')}</div>
                        </div>
                        <div className="spec-box">
                          <div className="spec-main">{getSpecValue(boat.specs[2])}</div>
                          <div className="spec-sub">
                            {getSpecValue(boat.specs[2]) === "1 Cabin" 
                              ? t('yachts.specs.cabin') 
                              : t('yachts.specs.cabins')
                            }
                          </div>
                        </div>
                        <div className="spec-box">
                          <div className="spec-main">{getSpecValue(boat.specs[3])}</div>
                          <div className="spec-sub">
                            {modalType === 'sale' 
                              ? t('yachts.specs.year')
                              : getSpecValue(boat.specs[3])
                            }
                          </div>
                        </div>
                      </div>
                      
                      <p className="boat-details">
                        {getTranslatedValue(boat.descriptionKey)}
                      </p>
                      
                      <div className="boat-actions">
                        <div className="boat-cost">
                          {boat.price}
                        </div>
                        <div className="boat-action-buttons">
                          <button 
                            className="pdf-download-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownloadPDF(boat.pdf, getTranslatedValue(boat.nameKey));
                            }}
                          >
                            <FaDownload /> PDF
                          </button>
                          <button 
                            className="whatsapp-inquiry-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleWhatsAppClick(getTranslatedValue(boat.nameKey), modalType);
                            }}
                          >
                            <FaWhatsapp /> Contact
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <YachtDetailModal />
    </div>
  );
};

export default Index;