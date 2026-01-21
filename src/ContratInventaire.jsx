import React, { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import './ContratInventaire.css';
import logo from './logo.png'; 

const ContratInventaire = ({ onBack }) => {
  const [inventaireData, setInventaireData] = useState(null);
  const [dateSignature, setDateSignature] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    
    const storedData = localStorage.getItem('inventaireData');
    
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        setInventaireData(parsedData);
        
      
        const today = new Date().toISOString().split('T')[0];
        setDateSignature(today);
      } catch (error) {
        console.error("Erreur lors du parsing des données:", error);
        alert("Erreur lors du chargement des données du contrat");
        onBack();
      }
    } else {
      console.warn("Aucune donnée trouvée dans le localStorage");
      alert("Aucune donnée d'inventaire disponible. Veuillez compléter le formulaire.");
      onBack();
    }
    
    setIsLoading(false);
  }, [onBack]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Contrat validé avec succès !');
    
    
    localStorage.removeItem('inventaireData');
    onBack();
  };

  const handleCancel = () => {
    
    onBack();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!inventaireData) return;
    
    const doc = new jsPDF();
    
   
    doc.addImage(logo, 'PNG', 20, 10, 30, 15);
    
    
    doc.setFontSize(16);
    doc.text('DECHARGE', doc.internal.pageSize.width / 2, 20, { align: 'center' });
    
  
    doc.setFontSize(10);
    doc.text('FOR214', 180, 15);
    doc.text('Version : 4', 180, 20);
    doc.text('Page 1/1', 180, 25);
    
    
    doc.setFontSize(12);
    doc.text(`Je soussigné ${inventaireData.utilisateur} déclare avoir reçu de la DSI le matériel suivant :`, 20, 40);
    
    
    doc.setFontSize(11);
    doc.rect(20, 50, 80, 10);
    doc.rect(100, 50, 90, 10);
    doc.text('MARQUE', 60, 57, { align: 'center' });
    doc.text('NUMERO SERIE', 145, 57, { align: 'center' });
    
    
    let yPosition = 60;
    if (inventaireData.materiel && Array.isArray(inventaireData.materiel)) {
      inventaireData.materiel.forEach((item, index) => {
        if (item.type && index < 3) {
          doc.rect(20, yPosition, 80, 10);
          doc.rect(100, yPosition, 90, 10);
          doc.text(`- ${item.type} ${item.marque || ''}`, 25, yPosition + 7);
          doc.text(item.serie || '********************************', 105, yPosition + 7);
          yPosition += 10;
        }
      });
    }
    
    
    yPosition += 10;
    doc.text('Autres :', 20, yPosition);
    yPosition += 10;
    
    
    doc.rect(20, yPosition, 80, 10);
    doc.rect(100, yPosition, 90, 10);
    doc.text('MARQUE', 60, yPosition + 7, { align: 'center' });
    doc.text('NUMERO SERIE', 145, yPosition + 7, { align: 'center' });
    
    for (let i = 0; i < 3; i++) {
      yPosition += 10;
      doc.rect(20, yPosition, 80, 10);
      doc.rect(100, yPosition, 90, 10);
      doc.text('*******************************', 25, yPosition + 7);
      doc.text('*******************************', 105, yPosition + 7);
    }
    

    yPosition += 30;
    doc.text('Date', 30, yPosition);
    doc.text('MATRICULE', 100, yPosition);
    doc.text('Signature', 160, yPosition);
    
    
    doc.text('_________________', 30, yPosition + 10);
    doc.text(inventaireData.matricule || '', 100, yPosition + 10);
    
   
    doc.text('_________________', 160, yPosition + 10);
    
    doc.save('Decharge_Materiel.pdf');
  };

  if (isLoading) {
    return <div className="contrat-page">Chargement des données...</div>;
  }

  if (!inventaireData) {
    return <div className="contrat-page">Aucune donnée disponible</div>;
  }

  return (
    <div className="contrat-page">
      <div className="contrat-card">
        <div className="contrat-header">
          <div className="header-left">
            <img src={logo} alt="Logo de l'entreprise" className="contrat-logo" />
          </div>
          <div className="header-center">
            <h1>DECHARGE</h1>
          </div>
          <div className="header-right">
            <p>FOR214</p>
            <p>Version : 4</p>
            <p>Page 1/1</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="contrat-content">
            <div className="declaration">
              <p>Je soussigné <strong>{inventaireData.utilisateur}</strong> déclare avoir reçu de la DSI le matériel suivant :</p>
            </div>
            
            <div className="materiel-table">
              <table>
                <thead>
                  <tr>
                    <th>MARQUE</th>
                    <th>NUMERO SERIE</th>
                  </tr>
                </thead>
                <tbody>
                  {inventaireData.materiel && Array.isArray(inventaireData.materiel) ? (
                    inventaireData.materiel.map((item, index) => (
                      item.type && index < 3 && (
                        <tr key={index}>
                          <td>- {item.type} {item.marque}</td>
                          <td>{item.serie || '********************************'}</td>
                        </tr>
                      )
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2">Aucun matériel disponible</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            <div className="autres-section">
              <p>Autres :</p>
              <table>
                <thead>
                  <tr>
                    <th>MARQUE</th>
                    <th>NUMERO SERIE</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((item) => (
                    <tr key={`autre-${item}`}>
                      <td></td>
                      <td></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="signature-section">
              <div className="signature-item">
                <label htmlFor="dateSignature">Date</label>
                <div className="empty-space date-space">
                 
                </div>
              </div>
              
              <div className="signature-item">
                <label>MATRICULE</label>
                <p>{inventaireData.matricule}</p>
              </div>
              
              <div className="signature-item">
                <label>Signature</label>
                <div className="empty-space signature-space">
                </div>
              </div>
            </div>
          </div>
          
          <div className="button-group">
            <button type="button" className="button cancel-button" onClick={handleCancel}>
              Annuler
            </button>
            
            <button type="button" className="button print-button" onClick={handlePrint}>
              Imprimer
            </button>
            <button type="button" className="button download-button" onClick={handleDownload}>
              Télécharger PDF
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContratInventaire;