import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import welcome from '../../assets/imgs/welcome.jpg';

export default function Home() {
  const navigate = useNavigate();
  
  return (
    <div className="welcome">
      <div className="container">
        <div className="fcard">
          <img src={welcome} alt="Welcome" className="welcome-img" />
        </div>
      </div>

      <h2 className="welcome-title">Enjoy Your Food</h2>
      <div className="btn-container">
        <button className='welcome-btn' onClick={() => navigate('/menu')}>Get Started</button>
      </div>
    </div>
  );
}