import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import villageData from '../data/villageData.json';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faChartBar, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';

import '../assets/styles/Dashboard.css';

const VillageDetailPage = () => {
    const { id } = useParams(); // URL से गांव की ID प्राप्त करें
    const { t, i18n } = useTranslation();
    const [village, setVillage] = useState(null);

    useEffect(() => {
        // ID के आधार पर गांव का डेटा खोजें
        const foundVillage = villageData.find(v => v.id === parseInt(id));
        setVillage(foundVillage);
    }, [id]);

    if (!village) {
        return (
            <div className="container detail-page-container">
                <h1>Village Not Found</h1>
                <p>Could not find village details for ID: {id}</p>
                <Link to="/" className="back-link"><FontAwesomeIcon icon={faArrowLeft} /> Back to Dashboard</Link>
            </div>
        );
    }
    
    // वर्तमान भाषा के अनुसार नाम चुनें
    const villageName = i18n.language === 'hi' ? village.name_hi : village.name_en;

    return (
        <div className="detail-page-container">
            <Link to="/" className="back-link">
                <FontAwesomeIcon icon={faArrowLeft} /> Back to Dashboard
            </Link>
            
            <div className="detail-header card">
                <h1>{villageName} ({village.district})</h1>
                <div className="progress-indicator">
                    <span className={`status-label ${village.status.split(' ')[0].toLowerCase()}`}>{village.status}</span>
                    <div className="progress-bar-bg">
                        <div className="progress-bar" style={{ width: `${village.progress}%` }}></div>
                    </div>
                    <strong>{village.progress}% Overall Progress</strong>
                </div>
            </div>

            <section className="detail-grid">
                {/* Dummy Project Status Card */}
                <div className="project-status-card card">
                    <h2><FontAwesomeIcon icon={faChartBar} /> Project Status Summary</h2>
                    <ul>
                        <li>Road Construction: 45% (Delayed)</li>
                        <li>School Building: 80% (On Track)</li>
                        <li>Water Supply: 100% (Completed)</li>
                        <li>**SC Population:** {village.sc_percent}%</li>
                    </ul>
                    <p className="mt-4">This is the detail page for **{villageName}**. Here you would integrate detailed charts, project lists, and photos.</p>
                </div>
                
                {/* Dummy Map/Location Card */}
                <div className="location-card card">
                    <h2><FontAwesomeIcon icon={faMapMarkerAlt} /> Location Details</h2>
                    <p>Latitude: {village.lat}, Longitude: {village.lng}</p>
                    <div className="map-placeholder">
                        {/* The actual Leaflet map component would go here */}
                        <p style={{textAlign: 'center', padding: '50px', backgroundColor: '#f0f0f0', border: '1px solid #ccc'}}>Map of {villageName}</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default VillageDetailPage;
