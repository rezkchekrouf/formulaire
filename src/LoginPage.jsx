import React, { useState } from 'react';
import './App.css';
import logo from './logo.png'; 
const LoginPage = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = () => {
    if (username === 'sifeddinerezk' && password === '12345678') {
      onLoginSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        
        <div className="login-logo" style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img 
            src={logo} 
            alt="Logo" 
            style={{ maxWidth: '150px', height: 'auto' }} 
          />
        </div>

        <div className="login-header">
          <h1>Connexion</h1>
          <p>Veuillez vous connecter pour accéder au formulaire</p>
        </div>

        {error && (
          <div className="error-message">
            Nom d'utilisateur ou mot de passe incorrect
          </div>
        )}

        <form className="login-form">
          <div className="form-group">
            <label htmlFor="username">Nom d'utilisateur</label>
            <div className="input-wrapper">
              <i className="icon user-icon">👤</i>
              <input
                id="username"
                type="text"
                placeholder="Entrez votre nom d'utilisateur"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <div className="input-wrapper">
              <i className="icon lock-icon">🔒</i>
              <input
                id="password"
                type="password"
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="button"
            className="login-button"
            onClick={handleLogin}
          >
            Entrer
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;