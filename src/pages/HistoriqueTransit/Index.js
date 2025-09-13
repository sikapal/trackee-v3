import React, { useState, useEffect } from 'react'
import {  FaEye,  FaPlus} from "react-icons/fa";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import HomeIcon from '@mui/icons-material/Home'
import styled from 'styled-components'
import { Chip } from '@mui/material'
import { Link } from "react-router-dom"
import { AirportShuttle, LocalShipping } from '@mui/icons-material'
import Button from '@mui/material/Button';
import Pagination from "@mui/material/Pagination";
import { MdSend } from 'react-icons/md';
import { Modal} from 'react-bootstrap';

const StyledBreadcrumb = styled(Chip)(({ theme }) => {
    return {
        height: '20px',
        color: 'text-primary'
    }
});


const HistoriqueTransit = () => {
  const [activeTab, setActiveTab] = useState('transfere');
  const [selectedColis, setSelectedColis] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  
  const colisNormaux = [
   {
    id: 'COL001',
    expediteur: 'Ngong Brice',
    destinataire: 'Mbia Sandrine',
    poids: '2.5 kg',
    type: 'Premium',
    adresseDepart: '123 Avenue Kennedy, Yaoundé',
    adresseArrivee: '456 Boulevard de la Liberté, Douala'
  },
  {
    id: 'COL002',
    expediteur: 'Tchoua Patrice',
    destinataire: 'Fouda Mireille',
    poids: '1.2 kg',
    type: 'dépeche',
    adresseDepart: '789 Rue du Marché Central, Douala',
    adresseArrivee: '321 Carrefour Elig-Edzoa, Yaoundé'
  },
  {
    id: 'COL003',
    expediteur: 'Aboubakar Ousmane',
    destinataire: 'Aminatou Halimatou',
    poids: '3.8 kg',
    type: 'colis',
    adresseDepart: '987 Avenue Lamido, Garoua',
    adresseArrivee: '654 Rue du Lycée Classique, Maroua'
  },
  {
    id: 'COL004',
    expediteur: 'Mbappe Samuel',
    destinataire: 'Ngo Belinga Clarisse',
    poids: '2.1 kg',
    type: 'dépeche',
    adresseDepart: '555 Carrefour Terminus Mimboman, Yaoundé',
    adresseArrivee: '666 Rue Ndokoti, Douala'
  },
  {
    id: 'COL005',
    expediteur: 'Ewane Georges',
    destinataire: 'Ngono Carine',
    poids: '1.8 kg',
    type: 'colis',
    adresseDepart: '777 Rue Kouogouo, Bafoussam',
    adresseArrivee: '888 Avenue Deïdo, Douala'
  },
  {
    id: 'COL006',
    expediteur: 'Talla Rodrigue',
    destinataire: 'Fokou Evelyne',
    poids: '3.2 kg',
    type: 'Premium',
    adresseDepart: '999 Carrefour Rond-Point, Dschang',
    adresseArrivee: '123 Rue Bonamoussadi, Douala'
  }
];

const colisTransferes = [
  {
    id: 'TRF001',
    expediteur: 'Biya Alain',
    destinataire: 'Mvogo Nadine',
    poids: '4.1 kg',
    type: 'Premium',
    adresseDepart: '111 Rue Bastos, Yaoundé',
    adresseArrivee: '222 Rue Bonanjo, Douala'
  },
  {
    id: 'TRF002',
    expediteur: 'Ngalle Maurice',
    destinataire: 'Essomba Stéphanie',
    poids: '2.9 kg',
    type: 'dépeche',
    adresseDepart: '333 Carrefour Marché A, Bafoussam',
    adresseArrivee: '444 Rue Deido, Douala'
  },
  {
    id: 'TRF003',
    expediteur: 'Owona Serge',
    destinataire: 'Abessolo Aline',
    poids: '1.5 kg',
    type: 'dépeche',
    adresseDepart: '456 Avenue Ahidjo, Garoua',
    adresseArrivee: '789 Rue Mokolo, Yaoundé'
  },
  {
    id: 'TRF004',
    expediteur: 'Kouamé Martial',
    destinataire: 'Ewolo Béatrice',
    poids: '3.7 kg',
    type: 'colis',
    adresseDepart: '321 Avenue Kondengui, Yaoundé',
    adresseArrivee: '654 Boulevard Joss, Douala'
  },
  {
    id: 'TRF005',
    expediteur: 'Djam Aboubakar',
    destinataire: 'Fadil Amina',
    poids: '2.3 kg',
    type: 'paquetss',
    adresseDepart: '987 Rue Marouaré, Maroua',
    adresseArrivee: '147 Avenue Omnisports, Yaoundé'
  }
  ];

  // Fonctions utilitaires
  const getCurrentColis = () => {
    return activeTab === 'normal' ? colisNormaux : colisTransferes;
  };

  const getColisCount = (type) => {
    return type === 'normal' ? colisNormaux.length : colisTransferes.length;
  };

  const getTotalPages = () => {
    return Math.ceil(getCurrentColis().length / itemsPerPage);
  };

  const getPaginatedColis = () => {
    const allColis = getCurrentColis();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return allColis.slice(startIndex, endIndex);
  };

  // Gestionnaires d'événements
  const handleColisClick = (colis) => {
    setSelectedColis(colis);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedColis(null);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelectedColis(null);
  };

  // Styles
  const styles = {
    container: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      maxWidth: '100%',
      margin: '0 auto',
      padding: '40px 20px',
      backgroundColor: '#f8fafc',
      minHeight: '100vh'
    },
    header: {
      textAlign: 'center',
      marginBottom: '10px'
    },
    title: {
      fontSize: '32px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 8px 0'
    },
    subtitle: {
      fontSize: '16px',
      color: '#64748b',
      margin: '0 0 40px 0'
    },
    tabContainer: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '12px',
      marginBottom: '40px',
      width: '100%',
      padding: '0 20px'
    },
    tab: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '20px 24px',
      borderRadius: '12px',
      border: 'none',
      fontSize: '18px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      justifyContent: 'center',
      width: '100%'
    },
    tabInactive: {
      backgroundColor: '#ffffff',
      color: '#64748b',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
    },
    tabActive: {
      backgroundColor: '#2563eb',
      color: '#ffffff',
      boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3)'
    },
    mainContent: {
      display: 'grid',
      gridTemplateColumns: '450px 1fr',
      gap: '32px',
      alignItems: 'start',
      maxWidth: '1400px',
      margin: '0 auto'
    },
    leftPanel: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      border: '1px solid #e2e8f0'
    },
    rightPanel: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      border: '1px solid #e2e8f0',
      minHeight: '500px'
    },
    sectionTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontSize: '20px',
      fontWeight: '600',
      color: '#1e293b',
      marginBottom: '24px'
    },
    colisCard: {
      border: '2px solid #e2e8f0',
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '16px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      backgroundColor: '#ffffff'
    },
    colisCardSelected: {
      borderColor: '#2563eb',
      backgroundColor: '#f8fafc'
    },
    colisCardHover: {
      borderColor: '#cbd5e1',
      backgroundColor: '#f1f5f9'
    },
    colisHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px'
    },
    colisId: {
      fontSize: '18px',
      fontWeight: '700',
      color: '#1e293b'
    },
    statusBadge: {
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600',
      backgroundColor: '#2563eb',
      color: '#ffffff'
    },
    colisInfo: {
      fontSize: '14px',
      color: '#64748b',
      lineHeight: '1.5',
      marginBottom: '8px'
    },
    colisDetails: {
      fontSize: '13px',
      color: '#94a3b8'
    },
    viewDetailsLink: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      color: '#2563eb',
      fontSize: '14px',
      fontWeight: '500',
      textDecoration: 'none',
      marginTop: '12px',
      cursor: 'pointer'
    },
    detailsContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    detailsTitle: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#1e293b',
      margin: '0 0 20px 0',
      paddingBottom: '12px',
      borderBottom: '1px solid #e2e8f0'
    },
    detailCard: {
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      padding: '16px',
      backgroundColor: '#ffffff'
    },
    detailCardGray: {
      backgroundColor: '#f8fafc'
    },
    detailField: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    detailLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '14px',
      fontWeight: '600',
      color: '#64748b'
    },
    detailValue: {
      fontSize: '16px',
      color: '#1e293b',
      fontWeight: '400',
      marginTop: '4px'
    },
    noSelection: {
      textAlign: 'center',
      color: '#64748b',
      fontSize: '16px',
      marginTop: '100px'
    },
    icon: {
      width: '16px',
      height: '16px'
    },
    pagination: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '8px',
      marginTop: '20px',
      padding: '16px 0'
    },
    paginationButton: {
      padding: '10px 16px',
      border: '1px solid #e2e8f0',
      backgroundColor: '#ffffff',
      color: '#64748b',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'all 0.2s ease',
      minWidth: '44px'
    },
    paginationButtonActive: {
      backgroundColor: '#2563eb',
      color: '#ffffff',
      borderColor: '#2563eb'
    },
    paginationButtonHover: {
      backgroundColor: '#f1f5f9',
      borderColor: '#cbd5e1'
    },
    paginationInfo: {
      fontSize: '14px',
      color: '#64748b',
      margin: '0 16px',
      fontWeight: '500',
      backgroundColor: '#f1f5f9',
      padding: '8px 12px',
      borderRadius: '6px'
    }
  };

  // Composants d'icônes
  const UserIcon = () => (
    <svg style={styles.icon} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
  );

  const LocationIcon = () => (
    <svg style={styles.icon} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
  );

  const TruckIcon = () => (
    <svg style={styles.icon} fill="currentColor" viewBox="0 0 20 20">
      <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      <path d="M3 4a1 1 0 00-1 1v10a1 1 0 002 0V7h2.5A1.5 1.5 0 018 8.5V13h8a1 1 0 002-2V8a1 1 0 00-1-1V5a1 1 0 00-1-1H3zM14 5v4a1.5 1.5 0 01-1.5 1.5h-2A1.5 1.5 0 019 9V5h5z" />
    </svg>
  );

  const PackageIcon = () => (
    <svg style={styles.icon} fill="currentColor" viewBox="0 0 20 20">
      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
    </svg>
  );

  const WeightIcon = () => (
    <svg style={styles.icon} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 2a1 1 0 000 2h6a1 1 0 100-2H7zm6 7a1 1 0 011 1v3a1 1 0 11-2 0v-3a1 1 0 011-1zm-3 3a1 1 0 100 2h.01a1 1 0 100-2H10zm-4 1a1 1 0 011-1h.01a1 1 0 110 2H7a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
  );

  return (
        <div className='right-content w-100'>

                          <div className='card shadow border-0 w-100 d-flex flex-row p-4'>
                              <h5 className='mb-0'>Transit</h5>
                              <Breadcrumbs aria-label='breadcrumb' className='breadcrumbs'>
                                  <StyledBreadcrumb
                                      className='styledbreadcrumbs'
                                      component="a"
                                      href="/"
                                      label="Dashboard"
                                      icon={<HomeIcon fontSize="small" />}
                                  />
           
                                  <StyledBreadcrumb
                                      className='styledbreadcrumbs'
                                      label="Historique"
                                      href="#"
                                      deleteIcon={<ExpandMoreIcon />}
                                  />
                              </Breadcrumbs>
                          </div>
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Gestionnaire de Colis</h1>
        <p style={styles.subtitle}>Gérez vos colis et transferts en temps réel</p>
      </div>
      
      <div style={styles.tabContainer}>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === 'normal' ? styles.tabActive : styles.tabInactive)
          }}
          onClick={() => handleTabChange('normal')}
        >
          <PackageIcon />
          Colis ({getColisCount('normal')})
        </button>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === 'transfere' ? styles.tabActive : styles.tabInactive)
          }}
          onClick={() => handleTabChange('transfere')}
        >
          <TruckIcon />
          Colis Transférés ({getColisCount('transfere')})
        </button>
      </div>

      <div style={styles.mainContent}>
        <div style={styles.leftPanel}>
          <h2 style={styles.sectionTitle}>
            <TruckIcon />
            {activeTab === 'normal' ? 'Colis' : 'Colis Transférés'}
          </h2>
          
          {getPaginatedColis().map((colis) => (
            <div
              key={colis.id}
              style={{
                ...styles.colisCard,
                ...(selectedColis?.id === colis.id ? styles.colisCardSelected : {})
              }}
              onClick={() => handleColisClick(colis)}
              onMouseEnter={(e) => {
                if (selectedColis?.id !== colis.id) {
                  Object.assign(e.currentTarget.style, styles.colisCardHover);
                }
              }}
              onMouseLeave={(e) => {
                if (selectedColis?.id !== colis.id) {
                  Object.assign(e.currentTarget.style, styles.colisCard);
                }
              }}
            >
              <div style={styles.colisHeader}>
                <div style={styles.colisId}>{colis.id}</div>
                <div style={styles.statusBadge}>
                  {activeTab === 'normal' ? 'Actif' : 'Transféré'}
                </div>
              </div>
              <div style={styles.colisInfo}>
                {colis.expediteur} → {colis.destinataire}
              </div>
              <div style={styles.colisDetails}>
                {colis.poids} • {colis.type}
              </div>
              <div style={styles.viewDetailsLink}>
                Voir détails
                <svg style={styles.icon} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          ))}

          {/* Pagination */}
          {getTotalPages() > 1 && (
            <div style={styles.pagination}>
              <button
                style={{
                  ...styles.paginationButton,
                  ...(currentPage === 1 ? { opacity: 0.5, cursor: 'not-allowed' } : {})
                }}
                onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Précédent
              </button>

              {Array.from({ length: getTotalPages() }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  style={{
                    ...styles.paginationButton,
                    ...(currentPage === page ? styles.paginationButtonActive : {})
                  }}
                  onClick={() => handlePageChange(page)}
                  onMouseEnter={(e) => {
                    if (currentPage !== page) {
                      Object.assign(e.target.style, styles.paginationButtonHover);
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== page) {
                      Object.assign(e.target.style, styles.paginationButton);
                    }
                  }}
                >
                  {page}
                </button>
              ))}

              <button
                style={{
                  ...styles.paginationButton,
                  ...(currentPage === getTotalPages() ? { opacity: 0.5, cursor: 'not-allowed' } : {})
                }}
                onClick={() => currentPage < getTotalPages() && handlePageChange(currentPage + 1)}
                disabled={currentPage === getTotalPages()}
              >
                Suivant
              </button>

              <div style={styles.paginationInfo}>
                Page {currentPage} sur {getTotalPages()}
              </div>
            </div>
          )}
        </div>

       <div style={styles.rightPanel}>
  {selectedColis ? (
    <>
      <h2 style={styles.detailsTitle}>
        Historique du Colis {selectedColis.id}
      </h2>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID Colis</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Lieu de transit</th>
            <th>Heure</th>
          </tr>
        </thead>
        <tbody>
          {activeTab === 'normal' ? (
            // Exemple : plusieurs transits
            <>
              <tr>
                <td>{selectedColis.id}</td>
                <td>{selectedColis.adresseDepart}</td>
                <td>{selectedColis.adresseArrivee}</td>
                <td>Centre Logistique Paris</td>
                <td>2025-09-12 08:45</td>
              </tr>
              <tr>
                <td>{selectedColis.id}</td>
                <td>{selectedColis.adresseDepart}</td>
                <td>{selectedColis.adresseArrivee}</td>
                <td>Plateforme Lyon</td>
                <td>2025-09-12 14:20</td>
              </tr>
              <tr>
                <td>{selectedColis.id}</td>
                <td>{selectedColis.adresseDepart}</td>
                <td>{selectedColis.adresseArrivee}</td>
                <td>Agence Toulouse</td>
                <td>2025-09-13 09:10</td>
              </tr>
            </>
          ) : (
            // Si colis transféré → une seule ligne
            <tr>
              <td>{selectedColis.id}</td>
              <td>{selectedColis.adresseDepart}</td>
              <td>{selectedColis.adresseArrivee}</td>
              <td>Transfert terminé</td>
              <td>2025-09-12 16:30</td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  ) : (
    <div style={styles.noSelection}>
      Sélectionnez un colis pour voir son historique
    </div>
  )}
</div>

      </div>
    </div>
    </div>
  );
};

export default HistoriqueTransit;