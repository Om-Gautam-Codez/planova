import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
  const { user, deleteAccount } = useAuth();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDeleteAccount = () => {
    // Directly delete account without password (as requested)
    // Passing user.password automatically to satisfy the function signature
    if (user) {
      deleteAccount(user.password);
      navigate('/login');
    }
  };

  return (
    <div>
      <h2 className="settings-title">⚙️ Settings</h2>

      <div className="settings-card settings-danger-zone">
        <h3>⚠️ Account</h3>
        <p>Signing out will permanently delete your account and all associated data. This cannot be undone!</p>
        
        {!showConfirm ? (
          <button className="settings-btn settings-btn-danger" onClick={() => setShowConfirm(true)}>
            Sign Out
          </button>
        ) : (
          <div className="settings-delete-confirm">
            <p style={{ fontSize: '15px', fontWeight: '600', color: '#dc2626' }}>
              Do You Really Want To Delete Your Account ?
            </p>
            <div className="btn-group">
              <button 
                className="settings-btn settings-btn-danger" 
                onClick={handleDeleteAccount}
              >
                Done
              </button>
              <button 
                className="settings-btn settings-btn-primary" 
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPage;