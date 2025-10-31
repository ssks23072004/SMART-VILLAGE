import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';

import villageData from '../data/villageData.json'; // Local Data Source
import KeyMetrics from '../components/Dashboard/KeyMetrics.jsx'; 
import "../assets/styles/Dashboard.css";

const DashboardPage = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredVillages, setFilteredVillages] = useState(villageData);
    
    // मैप सेंटर (उदाहरण के लिए: भारत का केंद्र)
    const mapCenter = [23.471, 78.0]; 

    useEffect(() => {
        const lowerCaseSearch = searchTerm.toLowerCase();
        const results = villageData.filter(village =>
            village.name_en.toLowerCase().includes(lowerCaseSearch) ||
            village.name_hi.toLowerCase().includes(lowerCaseSearch) ||
            village.district.toLowerCase().includes(lowerCaseSearch)
        );
        setFilteredVillages(results);
    }, [searchTerm]);

    const handleVillageClick = (id) => {
        navigate(`/village/${id}`); 
    };

    const getStatusClass = (status) => {
        return `village-item village-${status.split(' ')[0].toLowerCase()}`;
    };

    return (
        <div className="dashboard-container">
            {/* Top Search and State Selector Row */}
            <div className="state-search-row">
                <div className="state-selector">
                    <label>{t('state')}:</label>
                    <select><option>Madhya Pradesh</option></select>
                </div>
                
                <div className="search-box">
                    <input
                        type="text"
                        placeholder={t('search_village')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <FontAwesomeIcon icon={faSearch} />
                </div>
            </div>

            {/* Key Metrics Section */}
            <KeyMetrics />

            {/* Main Grid: Map & Village List */}
            <section className="main-grid">
                
                {/* 1. Dynamic Map Component */}
                <div className="map-card card">
                    <h2>{t('village_mapping')}</h2>
                    <MapContainer center={mapCenter} zoom={7} scrollWheelZoom={false} className="leaflet-map">
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        {filteredVillages.map((village) => (
                            <Marker position={[village.lat, village.lng]} key={village.id}>
                                <Popup>
                                    <div className="popup-content">
                                        <h3>{i18n.language === 'hi' ? village.name_hi : village.name_en}</h3>
                                        <p>District: {village.district}</p>
                                        <p>SC %: {village.sc_percent}%</p>
                                        <p>Progress: {village.progress}%</p>
                                        <button onClick={() => handleVillageClick(village.id)} className="detail-popup-btn">
                                            {t('view_details')}
                                        </button>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                    <div className="map-legend-items">
                        <span className="legend-item good">Good Progress</span>
                        <span className="legend-item moderate">Moderate Progress</span>
                        <span className="legend-item poor">Poor Progress</span>
                    </div>
                </div>

                {/* 2. Village List and Gaps */}
                <div className="village-list-card card">
                    <h2>{t('sc_villages')} ({filteredVillages.length})</h2>
                    <div className="village-list-scroll">
                        {filteredVillages.map((village) => (
                            <div key={village.id} className={getStatusClass(village.status)} onClick={() => handleVillageClick(village.id)}>
                                <div className="village-info">
                                    <h3 className="village-name">{i18n.language === 'hi' ? village.name_hi : village.name_en}</h3>
                                    <p>SC Population: **{village.sc_percent}%** | Progress: {village.progress}%</p>
                                </div>
                                <div className="village-stats">
                                    <div className="progress-bar-bg">
                                        <div className="progress-bar" style={{ width: `${village.progress}%` }}></div>
                                    </div>
                                    {village.gaps.includes('None') ? (
                                        <span className="gap-status ok">
                                            {t('no_critical_gaps')}
                                        </span>
                                    ) : (
                                        <span className="gap-status warning">
                                            <FontAwesomeIcon icon={faExclamationTriangle} /> {t('gap')}: {village.gaps[0]}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DashboardPage;
