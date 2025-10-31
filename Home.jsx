// src/pages/Home.jsx
import React from 'react';
import './index.css';
import './App.css';

function Home() {
  return (
    <div className="main-content">
      <header className="app-header">
        <div className="logo-section">
          <h1>GAZAN WEAPONS</h1>
        </div>
        <nav>
          <a href="/register">Register</a>
          <a href="/login">Login</a>
          <a href="/marketplace">Marketplace</a>
          <a href="/dashboard">Dashboard</a>
        </nav>
      </header>

      <section className="hero" style={{ textAlign: "center", padding: "40px 0 0 0" }}>
        <h2>The Premier NFT Marketplace for Military Weapons & Equipment</h2>
        <p>
          Discover exclusive digital assets, historic weapons, and participate in live auctions featuring famous personalities' collections.
        </p>
        <button className="btn" onClick={() => window.location.href='/register'}>
          Get Started
        </button>
      </section>

      <section>
        <h2>Browse by Category</h2>
        <div style={{display:'flex', gap:'23px', flexWrap:'wrap', justifyContent:"center"}}>
          <div className="card" style={{minWidth:"240px", flexGrow:1}}>
            <h3>🔫 Weapons</h3>
            <p>Explore a wide range of digital weapon NFTs from pistols to rifles.</p>
            <a className="btn" href="#weapons">Browse Weapons</a>
          </div>
          <div className="card" style={{minWidth:"240px", flexGrow:1}}>
            <h3>🎖️ Military Equipment</h3>
            <p>Tactical gear, combat vests, helmets, and more military assets.</p>
            <a className="btn" href="#equipment">Browse Equipment</a>
          </div>
          <div className="card" style={{minWidth:"240px", flexGrow:1}}>
            <h3>⭐ Famous Weapons Auction</h3>
            <p>Exclusive auctions of weapons owned by historical figures and celebrities.</p>
            <a className="btn" href="/marketplace">View Auctions</a>
          </div>
        </div>
      </section>

      <section>
        <h2>Featured Products</h2>
        <div style={{display:'flex', gap:'17px', flexWrap:'wrap', justifyContent:"center"}}>
          <div className="card">
            <h3>Historic Pistol</h3>
            <p>This legendary pistol is a rare collector's item with historical significance.</p>
            <p><strong>Current Bid:</strong> 4.7 ETH</p>
            <button className="btn">View Auction</button>
          </div>
          <div className="card">
            <h3>Elite Tactical Gear</h3>
            <p>Professional military-grade tactical vest and full combat equipment set.</p>
            <p><strong>Price:</strong> 2.8 ETH</p>
            <button className="btn">Buy Now</button>
          </div>
        </div>
      </section>

      <footer style={{marginTop: "48px", color:"#a0b8cc", background:"#171f26", textAlign:"center", padding:"19px", borderRadius:"8px"}}>
        &copy; 2025 GAZAN WEAPONS. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;
