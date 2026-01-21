import React, { useState } from 'react';
import Tabs from './Tabs';
import LoginPage from './LoginPage';
import FormulairePage from './FormulairePage';
import ContratInventaire from './ContratInventaire';

const App = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const handleTabClick = (tab) => {
    if (tab !== 'login' && !isLoggedIn) {
      return;
    }
    setActiveTab(tab);
  };
  
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setActiveTab('form');
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('login');
  };
  
  const handleShowContract = () => {
    setActiveTab('inventory');
  };
  
  return (
    <div className="container">
      <Tabs 
        activeTab={activeTab} 
        onTabClick={handleTabClick}
        isLoggedIn={isLoggedIn} 
      />
      
      {activeTab === 'login' && (
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      )}
      
      {activeTab === 'form' && isLoggedIn && (
        <FormulairePage onLogout={handleLogout} onShowContract={handleShowContract} />
      )}
      
      {activeTab === 'inventory' && isLoggedIn && (
        <ContratInventaire onBack={() => setActiveTab('form')} />
      )}
    </div>
  );
};

export default App;