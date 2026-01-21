import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faLaptop, faMapMarkerAlt, faCalendarAlt, faBarcode } from '@fortawesome/free-solid-svg-icons';
import logo from './logo.png'; 
const FormulairePage = ({ onLogout, onShowContract }) => {
 
  const employes = [
    { matricule: '12', utilisateur: 'farisy mohamed', materiel: [{ type: 'PC portable', marque: 'Dell', serie: 'X123', dateAcquisition: '2023-01-01' },{ type: 'ecran', marque: 'Lenovo', serie: 'B789', dateAcquisition: '2023-01-05' }], emplacement: 'Bureau 12', etat: 'neuf' },
    { matricule: '123', utilisateur: 'ikram mouida', materiel: [{ type: 'Laptop', marque: 'HP', serie: 'A456', dateAcquisition: '2022-05-12' }], emplacement: 'Salle des serveurs', etat: 'usage' },
    { matricule: '1234', utilisateur: 'azmoud fatima', materiel: [{ type: 'ecran', marque: 'Lenovo', serie: 'B789', dateAcquisition: '2021-03-15' },{ type: 'ecran', marque: 'Lenovo', serie: 'B789', dateAcquisition: '2021-03-20' }], emplacement: 'Bureau 7', etat: 'reconditionne' },
    { matricule: '1234', utilisateur: 'sifeddine cherrafi', materiel: [{ type: 'unite centrale', marque: 'Dell', serie: 'X123', dateAcquisition: '2023-01-01' }], emplacement: 'Bureau 12', etat: 'neuf' },
    { matricule: '12345', utilisateur: 'rezk chekrouf', materiel: [{ type: 'souris', marque: 'Dell', serie: 'X123', dateAcquisition: '2023-01-10' }], emplacement: 'Bureau 12', etat: 'neuf' },
    { matricule: '123456', utilisateur: 'mehdi amal', materiel: [{ type: 'ordinateur', marque: 'Dell', serie: 'X123', dateAcquisition: '2023-01-15' },{ type: 'souris', marque: 'Dell', serie: 'X123', dateAcquisition: '2023-01-20' }], emplacement: 'Bureau 12', etat: 'neuf' },
    { matricule: '1234567', utilisateur: 'sanae mouida', materiel: [{ type: 'ordinateur', marque: 'Dell', serie: 'X123', dateAcquisition: '2023-01-15' },{ type: 'ecran', marque: 'hp', serie: 'X123', dateAcquisition: '2023-01-20' }], emplacement: 'Bureau 12', etat: 'neuf' },
  ];

  const [formData, setFormData] = useState({
    matricule: '',
    utilisateur: '',
    materiel: [{ type: '', marque: '', serie: '', dateAcquisition: '' }],
    emplacement: '',
    etat: 'neuf',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleMatriculeChange = (e) => {
    const matricule = e.target.value;
    setFormData({
      ...formData,
      matricule: matricule,
    });

    const employe = employes.find((emp) => emp.matricule === matricule);
    
    if (employe) {
      setFormData({
        matricule: matricule,
        utilisateur: employe.utilisateur,
        materiel: employe.materiel,
        emplacement: employe.emplacement,
        etat: employe.etat,
      });
    } else {
      setFormData({
        matricule: matricule,
        utilisateur: '',
        materiel: [{ type: '', marque: '', serie: '', dateAcquisition: '' }],
        emplacement: '',
        etat: 'neuf',
      });
    }
  };

  const handleMaterielChange = (index, field, value) => {
    const updatedMateriel = [...formData.materiel];
    updatedMateriel[index] = {
      ...updatedMateriel[index],
      [field]: value,
    };
    
    setFormData({
      ...formData,
      materiel: updatedMateriel,
    });
  };

  const addMaterielRow = () => {
    setFormData({
      ...formData,
      materiel: [...formData.materiel, { type: '', marque: '', serie: '', dateAcquisition: '' }],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Formulaire enregistré avec succès!');
  };

  const handleReset = () => {
    setFormData({
      matricule: '',
      utilisateur: '',
      materiel: [{ type: '', marque: '', serie: '', dateAcquisition: '' }],
      emplacement: '',
      etat: 'neuf',
    });
  };

  const handleShowContract = () => {
    localStorage.setItem('inventaireData', JSON.stringify(formData));
    onShowContract();
  };

  return (
    <div className="formulaire-page">
      <button className="logout-button" onClick={onLogout}>
        Déconnexion
      </button>
      
      <div className="formulaire-card">
        {}
        <div className="formulaire-logo" style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img 
            src={logo} 
            alt="Logo" 
            style={{ maxWidth: '150px', height: 'auto' }} 
          />
        </div>

        <div className="formulaire-header">
          <h1>Formulaire de Matériel Informatique</h1>
          <p>Veuillez compléter les informations ci-dessous</p>
        </div>
        
        <form onSubmit={handleSubmit} className="formulaire-form">
          <div className="form-group">
            <label htmlFor="matricule">Numéro de matricule</label>
            <div className="input-wrapper">
              <input
                type="text"
                id="matricule"
                name="matricule"
                placeholder="Numéro de matricule"
                value={formData.matricule}
                onChange={handleMatriculeChange}
              />
              <FontAwesomeIcon icon={faBarcode} className="icon" />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="utilisateur">Nom de l'utilisateur</label>
            <div className="input-wrapper">
              <input
                type="text"
                id="utilisateur"
                name="utilisateur"
                placeholder="Nom de l'utilisateur"
                value={formData.utilisateur}
                onChange={handleChange}
              />
              <FontAwesomeIcon icon={faUser} className="icon" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="emplacement">Emplacement</label>
            <div className="input-wrapper">
              <input
                type="text"
                id="emplacement"
                name="emplacement"
                placeholder="Emplacement de l'employé"
                value={formData.emplacement}
                onChange={handleChange}
              />
              <FontAwesomeIcon icon={faMapMarkerAlt} className="icon" />
            </div>
          </div>

          <div className="form-group">
            <label>Types de matériel</label>
            {formData.materiel.map((item, index) => (
              <div className="material-row" key={index} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <div className="input-wrapper" style={{ flex: 1 }}>
                  <input
                    type="text"
                    placeholder="Type"
                    value={item.type}
                    onChange={(e) => handleMaterielChange(index, 'type', e.target.value)}
                  />
                  <FontAwesomeIcon icon={faLaptop} className="icon" />
                </div>
                <div className="input-wrapper" style={{ flex: 1 }}>
                  <input
                    type="text"
                    placeholder="Marque"
                    value={item.marque}
                    onChange={(e) => handleMaterielChange(index, 'marque', e.target.value)}
                  />
                </div>
                <div className="input-wrapper" style={{ flex: 1 }}>
                  <input
                    type="text"
                    placeholder="Num de série"
                    value={item.serie}
                    onChange={(e) => handleMaterielChange(index, 'serie', e.target.value)}
                  />
                </div>
                <div className="input-wrapper" style={{ flex: 1 }}>
                  <input
                    type="date"
                    placeholder="Date d'acquisition"
                    value={item.dateAcquisition || ''}
                    onChange={(e) => handleMaterielChange(index, 'dateAcquisition', e.target.value)}
                  />
                  <FontAwesomeIcon icon={faCalendarAlt} className="icon" />
                </div>
              </div>
            ))}
            <button type="button" className="reset-button" onClick={addMaterielRow} style={{ marginTop: '10px' }}>
              Ajouter une ligne
            </button>
          </div>

          <div className="form-group">
            <label>État</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="etat"
                  value="neuf"
                  checked={formData.etat === 'neuf'}
                  onChange={handleChange}
                />
                Neuf
              </label>
              <label>
                <input
                  type="radio"
                  name="etat"
                  value="reconditionne"
                  checked={formData.etat === 'reconditionne'}
                  onChange={handleChange}
                />
                Reconditionné
              </label>
              <label>
                <input
                  type="radio"
                  name="etat"
                  value="usage"
                  checked={formData.etat === 'usage'}
                  onChange={handleChange}
                />
                Usagé
              </label>
            </div>
          </div>

          <div className="form-buttons">
            <button type="button" className="reset-button" onClick={handleReset}>
              Réinitialiser
            </button>
            <button type="submit" className="submit-button">
              Enregistrer
            </button>
            <button type="button" className="print-button" onClick={handleShowContract}>
              Contrat d'inventaire
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormulairePage;