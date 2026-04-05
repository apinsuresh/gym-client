import React, { useState } from 'react';
import { X, Send, Shield, Zap } from 'lucide-react';
import './RegistrationModal.css';

const RegistrationModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: 'Athlete'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`REGISTRATION INITIATED FOR ${formData.name}. ELITE PROTOCOL ACTIVATED.`);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="modal-header">
          <h4 className="accent-cyan">ELITE MEMBERSHIP</h4>
          <h2>JOIN THE <span className="accent-red">REVOLUTION</span></h2>
          <p>Your transformation journey begins here. Enter your coordinates to activate your elite protocol.</p>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>FULL NAME</label>
            <input 
              type="text" 
              placeholder="e.g. John Wick" 
              required 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>EMAIL ADDRESS</label>
            <input 
              type="email" 
              placeholder="john@elite.com" 
              required 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>PHONE NUMBER</label>
            <input 
              type="tel" 
              placeholder="+1 (555) 000-0000" 
              required 
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>SELECT PROTOCOL</label>
            <select 
              value={formData.plan} 
              onChange={(e) => setFormData({...formData, plan: e.target.value})}
            >
              <option value="Starter">STARTER PLAN - $49</option>
              <option value="Athlete">ATHLETE PLAN - $89</option>
              <option value="Elite">ELITE PLAN - $149</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary btn-full mt-3">
            ACTIVATE MY MEMBERSHIP <Send size={18} />
          </button>
        </form>

        <div className="modal-footer">
          <span><Shield size={14} /> SECURE CRYPTOGRAPHY</span>
          <span><Zap size={14} /> INSTANT ACTIVATION</span>
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;
