import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MainContent from './components/MainContent';
import RegistrationModal from './components/RegistrationModal';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="App">
       <Navbar onJoinNow={openModal} />
       <Hero onStartClick={openModal} />
       <MainContent onRegisterClick={openModal} />
       
       <RegistrationModal 
         isOpen={isModalOpen} 
         onClose={closeModal} 
       />
    </div>
  );
}

export default App;
