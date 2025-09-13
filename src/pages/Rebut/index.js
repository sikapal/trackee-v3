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

const Rebut = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Données d'exemple pour les rébuts
  const rebutsData = [
    {
      id: "COL001",
      nature: "Colis Document",
      nomExpediteur: "kamdem",
      destination: "Yaoundé",
      numeroExpediteur: "0123456789",
      numeroDestinataire: "0987654321"
    },
    {
      id: "COL002", 
      nature: "Paquet",
      nomExpediteur: "Marie Martin",
      destination: "Edea",
      numeroExpediteur: "0147258369",
      numeroDestinataire: "0159753486"
    },
    {
      id: "COL003",
      nature: "Colis",
      nomExpediteur: "Pierre Dubois",
      destination: "Bertoua", 
      numeroExpediteur: "0198765432",
      numeroDestinataire: "0123987456"
    },
    {
      id: "COL004",
      nature: "Document",
      nomExpediteur: "Sophie Laurent",
        destination: "Bertoua", 
      numeroExpediteur: "0165432198",
      numeroDestinataire: "0198765123"
    },
    {
      id: "COL005",
      nature: "Colis",
      nomExpediteur: "Marc Rousseau",
      destination: "Bertoua", 
      numeroExpediteur: "0187654321",
      numeroDestinataire: "0156789432"
    },
    {
      id: "COL006",
      nature: "Express",
      nomExpediteur: "Alice Bernard",
         destination: "Mbouda", 
      numeroExpediteur: "0134567890",
      numeroDestinataire: "0145678901"
    },
    {
      id: "COL007",
      nature: "Document",
      nomExpediteur: "Ekane",
      destination: "Bangem", 
      numeroExpediteur: "0156789012",
      numeroDestinataire: "0167890123"
    },
    {
      id: "COL008",
      nature: "Colis",
      nomExpediteur: "Lucien",
      destination: "Nantes",
      numeroExpediteur: "0178901234",
      numeroDestinataire: "0189012345"
    },
    {
      id: "COL009",
      nature: "Express",
      nomExpediteur: "Sikapa",
      destination: "Rennes",
      numeroExpediteur: "0190123456",
      numeroDestinataire: "0101234567"
    },
    {
      id: "COL010",
      nature: "Colis",
      nomExpediteur: "Emma Lefevre",
      destination: "Dijon",
      numeroExpediteur: "0112345678",
      numeroDestinataire: "0123456780"
    },
    {
      id: "COL011",
      nature: "Document",
      nomExpediteur: "Lucas Simon",
      destination: "Clermont-Ferrand",
      numeroExpediteur: "0124567890",
      numeroDestinataire: "0135678901"
    },
    {
      id: "COL012",
      nature: "Express",
      nomExpediteur: "Julie Michel",
      destination: "Tours",
      numeroExpediteur: "0146789012",
      numeroDestinataire: "0157890123"
    }
  ];

  // Filtrer les données basées sur la recherche
  const filteredData = rebutsData.filter(item =>
    item.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculer la pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredData.slice(startIndex, endIndex);

  // Gérer le changement de page
  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  // Réinitialiser la page quand on recherche
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className='right-content w-100'>
                <div className='card shadow border-0 w-100 d-flex flex-row p-4'>
                    <h5 className='mb-0'>Les Rébuts</h5>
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
                            label="Les Rébuts"
                            href="#"
                            deleteIcon={<ExpandMoreIcon />}
                        />
                    </Breadcrumbs>
                </div>


                <div className='card shadow border-0 mt-4 p-4'>
                    <div className='d-flex justify-content-between align-items-center mb-4'>
                        <h5 className='mb-0'>Liste des rébuts</h5>
                       
                    </div>

                    {/* Barre de recherche */}
                    <div className='mb-4'>
                        <div className='row'>
                            <div className='col-md-4'>
                                <div className='form-group'>
                                    <label className='form-label mb-2'>Rechercher par ID Colis</label>
                                    <input
                                        type='text'
                                        className='form-control'
                                        placeholder='Entrez ID du colis...'
                                        value={searchTerm}
                                        onChange={handleSearchChange}
                                        style={{
                                            borderRadius: '8px',
                                            border: '1px solid #e0e0e0',
                                            padding: '10px 15px'
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tableau des rébuts */}
                    <div className='table-responsive'>
                        <table className='table table-striped table-hover'>
                            <thead style={{ backgroundColor: '#f8f9fa' }}>
                                <tr>
                                    <th scope='col' style={{ fontWeight: '600', color: '#495057', padding: '15px' }}>
                                        ID Colis
                                    </th>
                                    <th scope='col' style={{ fontWeight: '600', color: '#495057', padding: '15px' }}>
                                        Nature
                                    </th>
                                    <th scope='col' style={{ fontWeight: '600', color: '#495057', padding: '15px' }}>
                                        Nom Expéditeur
                                    </th>
                                    <th scope='col' style={{ fontWeight: '600', color: '#495057', padding: '15px' }}>
                                        Destination
                                    </th>
                                    <th scope='col' style={{ fontWeight: '600', color: '#495057', padding: '15px' }}>
                                        N° Expéditeur
                                    </th>
                                    <th scope='col' style={{ fontWeight: '600', color: '#495057', padding: '15px' }}>
                                        N° Destinataire
                                    </th>
                                    <th scope='col' style={{ fontWeight: '600', color: '#495057', padding: '15px' }}>
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.length > 0 ? (
                                    currentItems.map((item, index) => (
                                        <tr key={index} style={{ borderBottom: '1px solid #dee2e6' }}>
                                            <td style={{ padding: '15px', fontWeight: '500', color: '#007bff' }}>
                                                {item.id}
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <span 
                                                    className={`badge ${
                                                        item.nature === 'Document' ? 'bg-warning' :
                                                        item.nature === 'Express' ? 'bg-success' :
                                                        'bg-secondary'
                                                    }`}
                                                    style={{ padding: '5px 10px', fontSize: '12px' }}
                                                >
                                                    {item.nature}
                                                </span>
                                            </td>
                                            <td style={{ padding: '15px' }}>{item.nomExpediteur}</td>
                                            <td style={{ padding: '15px' }}>
                                                <div className='d-flex align-items-center'>
                                                    <LocalShipping style={{ marginRight: '5px', color: '#6c757d', fontSize: '16px' }} />
                                                    {item.destination}
                                                </div>
                                            </td>
                                            <td style={{ padding: '15px', color: '#6c757d' }}>
                                                {item.numeroExpediteur}
                                            </td>
                                            <td style={{ padding: '15px', color: '#6c757d' }}>
                                                {item.numeroDestinataire}
                                            </td>
                                            <td style={{ padding: '15px' }}>
                                                <button 
                                                    className='btn btn-outline-primary btn-sm'
                                                    style={{ 
                                                        borderRadius: '5px',
                                                        padding: '5px 10px',
                                                        fontSize: '12px'
                                                    }}
                                                >
                                                    <FaEye style={{ marginRight: '5px' }} />
                                                    Voir
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan='7' style={{ textAlign: 'center', padding: '30px', color: '#6c757d' }}>
                                            <div>
                                                <LocalShipping style={{ fontSize: '48px', marginBottom: '15px', opacity: '0.3' }} />
                                                <p className='mb-0'>Aucun colis trouvé avec cet ID</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {filteredData.length > 0 && (
                        <div className='d-flex justify-content-between align-items-center mt-4'>
                            <div>
                                <span className='text-muted'>
                                    Affichage de {startIndex + 1} à {Math.min(endIndex, filteredData.length)} sur {filteredData.length} résultat(s)
                                </span>
                            </div>
                            <Pagination 
                                count={totalPages} 
                                page={currentPage}
                                onChange={handlePageChange}
                                color="primary" 
                                variant="outlined" 
                                shape="rounded"
                                showFirstButton 
                                showLastButton
                            />
                        </div>
                    )}
                  
                 </div>                             
                        
    </div>
  )
}

export default Rebut