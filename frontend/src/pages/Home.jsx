import React, { useState } from 'react';
import { authSignup } from '../api';
import '../styles/home.css';

const Home = ({ onOpenAuth }) => {
  

  return (
    <section className="home container">
      <div className="hero">


        <h1>Smart Care — Hospital Management</h1>
        <p>Find trusted doctors & book appointments easily.</p>
        <div className="cta">
          <button className="btn primary" onClick={() => window.location.href = '/doctors'}>Find Doctors</button>
        </div>

        <footere/>
      </div>

    
    </section>
  );
};

export default Home;
