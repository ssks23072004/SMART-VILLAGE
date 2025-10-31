

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faChartBar, faMapMarkerAlt, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import villageData from "../data/villageData.json";
import "../assets/styles/VillageDetailPage.css";

const VillageDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const village = villageData.find(v => v.id === parseInt(id));

  if (!village) {
    return (
      <div className="village-error">
        <h2>⚠️ Village not found</h2>
        <button onClick={() => navigate(-1)}><FontAwesomeIcon icon={faArrowLeft} /> Go Back</button>
      </div>
    );
  }

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    village.lng - 0.02
  }%2C${village.lat - 0.02}%2C${village.lng + 0.02}%2C${village.lat + 0.02}&layer=mapnik&marker=${village.lat}%2C${village.lng}`;

  return (
    <div className="village-detail-container">
      <header className="village-header">
        <button onClick={() => navigate(-1)}><FontAwesomeIcon icon={faArrowLeft} /> Back</button>
        <h1>{village.name_en} <span>({village.name_hi})</span></h1>
        <p><FontAwesomeIcon icon={faMapMarkerAlt} /> {village.district}, {village.state}</p>
      </header>

      {/* Overview */}
      <div className="village-overview card">
        <h2><FontAwesomeIcon icon={faInfoCircle} /> Overview</h2>
        <ul>
          <li><strong>Population:</strong> {village.population}</li>
          <li><strong>SC Population:</strong> {village.sc_percent}%</li>
          <li><strong>Development Score:</strong> {village.developmentScore}</li>
          <li><strong>Progress:</strong> {village.progress}%</li>
        </ul>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${village.progress}%` }}></div>
        </div>
      </div>

      {/* Amenities */}
      <div className="village-amenities card">
        <h2><FontAwesomeIcon icon={faChartBar} /> Key Amenities</h2>
        <ul>
          {Object.entries(village.amenities).map(([key, value]) => (
            <li key={key}><strong>{key}:</strong> {value}</li>
          ))}
        </ul>
      </div>

      {/* Map */}
      <div className="village-map card">
        <h2><FontAwesomeIcon icon={faMapMarkerAlt} /> Map</h2>
        <iframe title={`map-${village.id}`} src={mapUrl} className="village-map-frame" loading="lazy" />
      </div>
    </div>
  );
};

export default VillageDetailPage;