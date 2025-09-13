import React, { useState } from 'react'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import HomeIcon from '@mui/icons-material/Home'
import styled from 'styled-components'
import { Chip } from '@mui/material'
import { FileDown, Printer, Calendar } from 'lucide-react'

const StyledBreadcrumb = styled(Chip)(({ theme }) => {
  return {
    height: '20px',
    color: 'text-primary'
  }
});

const Rapports = () => {
  const [dateRange, setDateRange] = useState({
    start: '2025-01-01',
    end: '2025-09-10'
  });

  // --- Pagination states ---
  const [typePage, setTypePage] = useState(1);
  const [txnPage, setTxnPage] = useState(1);
  const rowsPerPage = 5;

  // --- Données simulées ---
  const company = {
    id: 'ENT001',
    name: 'Cerise',
    sector: 'Distribution postale',
    status: 'Actif',
    transactions: [
      { id: 'TXN001', date: '09/01/2025', type: 'Lettre recommandée', weight: 0.02, destination: 'Yaoundé', price: 2500, status: "Validé" },
      { id: 'TXN002', date: '09/01/2025', type: 'Colis standard', weight: 2.5, destination: 'Douala', price: 8000, status: "Validé" },
      { id: 'TXN003', date: '08/01/2025', type: 'Lettre prioritaire', weight: 0.1, destination: 'Bafoussam', price: 1500, status: "Rebut" },
      { id: 'TXN004', date: '07/01/2025', type: 'Colis express', weight: 5.2, destination: 'Garoua', price: 12000, status: "Validé" },
      { id: 'TXN005', date: '06/01/2025', type: 'Colis standard', weight: 3.1, destination: 'Bertoua', price: 9500, status: "Validé" },
      { id: 'TXN006', date: '05/01/2025', type: 'Lettre recommandée', weight: 0.03, destination: 'Ngaoundéré', price: 3000, status: "Validé" },
      { id: 'TXN007', date: '04/01/2025', type: 'Colis express', weight: 1.8, destination: 'Kribi', price: 6000, status: "Rebut" }
    ]
  };

  const getCompanyStats = (company) => {
    const transactions = company.transactions.filter(t => {
      const transactionDate = new Date(t.date.split('/').reverse().join('-'));
      const startDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);
      return transactionDate >= startDate && transactionDate <= endDate;
    });

    const typeStats = {};
    transactions.forEach(t => {
      if (!typeStats[t.type]) {
        typeStats[t.type] = { count: 0, weight: 0, revenue: 0 };
      }
      typeStats[t.type].count += 1;
      typeStats[t.type].weight += t.weight;
      typeStats[t.type].revenue += t.price;
    });

    return {
      transactions: transactions.length,
      totalWeight: transactions.reduce((sum, t) => sum + t.weight, 0),
      totalRevenue: transactions.reduce((sum, t) => sum + t.price, 0),
      rebuts: transactions.filter(t => t.status === "Rebut").length,
      typeStats,
      allTransactions: transactions
    };
  };

  const stats = getCompanyStats(company);

  // --- Pagination helpers ---
  const paginate = (data, page) => {
    const start = (page - 1) * rowsPerPage;
    return data.slice(start, start + rowsPerPage);
  };

  const typeStatsArray = Object.entries(stats.typeStats);

  // --- Fonctions export ---
  const handlePrint = () => {
    window.print();
  };

  const handleExportExcel = () => {
    alert("Export Excel en cours (à connecter avec SheetJS ou backend)...");
  };

  const handleExportPDF = () => {
    alert("Export PDF en cours (à connecter avec jsPDF ou backend)...");
  };

  return (
    <div className='right-content w-100'>
      {/* Breadcrumb */}
      <div className='card shadow border-0 w-100 d-flex flex-row p-4 mb-4 justify-content-between align-items-center'>
        <h5 className='mb-0'>{company.name}</h5>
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
            label="Rapports"
            deleteIcon={<ExpandMoreIcon />}
          />
        </Breadcrumbs>
      </div>

      {/* Cards Statistiques */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white shadow p-3">
            <h6>Transactions</h6>
            <h4>{stats.transactions}</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-dark shadow p-3">
            <h6>Poids total</h6>
            <h4>{stats.totalWeight.toFixed(2)} kg</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white shadow p-3">
            <h6>Revenus totaux</h6>
            <h4>{stats.totalRevenue.toLocaleString()} FCFA</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-danger text-white shadow p-3">
            <h6>Rebuts</h6>
            <h4>{stats.rebuts}</h4>
          </div>
        </div>
      </div>

      {/* Période */}
      <div className="card shadow border-0 w-100 p-4 mb-4">
        <div className="d-flex align-items-center gap-4 mb-0">
          <div className="d-flex align-items-center gap-2">
            <Calendar size={20} className="text-primary" />
            <span className="fw-semibold">Période d'analyse</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              className="form-control form-control-sm"
              style={{ width: 'auto' }}
            />
            <span>à</span>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              className="form-control form-control-sm"
              style={{ width: 'auto' }}
            />
          </div>
        </div>
      </div>

      {/* Boutons Export */}
      <div className="mb-3 d-flex gap-2">
        <button className="btn btn-outline-primary d-flex align-items-center gap-2" onClick={handlePrint}>
          <Printer size={18} /> Imprimer
        </button>
        <button className="btn btn-outline-success d-flex align-items-center gap-2" onClick={handleExportExcel}>
          <FileDown size={18} /> Export Excel
        </button>
        <button className="btn btn-outline-danger d-flex align-items-center gap-2" onClick={handleExportPDF}>
          <FileDown size={18} /> Export PDF
        </button>
      </div>

      {/* Analyse par type de colis */}
      <div className="card shadow border-0 w-100 p-4 mb-4">
        <h4 className="mb-4">Analyse par type de colis</h4>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>Type de colis</th>
                <th>Nombre</th>
                <th>Volume (kg)</th>
                <th>Prix moyen</th>
                <th>Revenus total</th>
              </tr>
            </thead>
            <tbody>
              {paginate(typeStatsArray, typePage).map(([type, data]) => (
                <tr key={type}>
                  <td>{type}</td>
                  <td>{data.count}</td>
                  <td>{data.weight.toFixed(1)} kg</td>
                  <td>{(data.revenue / data.count).toFixed(2)} FCFA</td>
                  <td>{data.revenue.toFixed(1)} FCFA</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination controls */}
        <div className="d-flex justify-content-between align-items-center">
          <button
            className="btn btn-sm btn-outline-primary"
            disabled={typePage === 1}
            onClick={() => setTypePage(p => p - 1)}
          >
            Précédent
          </button>
          <span>Page {typePage} / {Math.ceil(typeStatsArray.length / rowsPerPage)}</span>
          <button
            className="btn btn-sm btn-outline-primary"
            disabled={typePage === Math.ceil(typeStatsArray.length / rowsPerPage)}
            onClick={() => setTypePage(p => p + 1)}
          >
            Suivant
          </button>
        </div>
      </div>

      {/* Détail transactions */}
      <div className="card shadow border-0 w-100 p-4">
        <h4 className="mb-2">Détail des transactions</h4>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead className="table-light">
              <tr>
                <th>Date</th>
                <th>ID Transaction</th>
                <th>Type</th>
                <th>Poids</th>
                <th>Destination</th>
                <th>Prix (FCFA)</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {paginate(stats.allTransactions, txnPage).map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>{t.id}</td>
                  <td>{t.type}</td>
                  <td>{t.weight} kg</td>
                  <td>{t.destination}</td>
                  <td>{t.price.toLocaleString()}</td>
                  <td className={t.status === "Rebut" ? "text-danger fw-bold" : "text-success fw-bold"}>
                    {t.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination controls */}
        <div className="d-flex justify-content-between align-items-center">
          <button
            className="btn btn-sm btn-outline-primary"
            disabled={txnPage === 1}
            onClick={() => setTxnPage(p => p - 1)}
          >
            Précédent
          </button>
          <span>Page {txnPage} / {Math.ceil(stats.allTransactions.length / rowsPerPage)}</span>
          <button
            className="btn btn-sm btn-outline-primary"
            disabled={txnPage === Math.ceil(stats.allTransactions.length / rowsPerPage)}
            onClick={() => setTxnPage(p => p + 1)}
          >
            Suivant
          </button>
        </div>
      </div>
    </div>
  )
}

export default Rapports
