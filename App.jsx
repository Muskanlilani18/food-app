import React, { useState } from 'react';
import ProductList from './ProductList';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      <div className="landing-page">
        <h1>Welcome To Paradise Nursery</h1>
        <p>Your one-stop shop for beautiful indoor plants.</p>
        <button className="get-started-btn" onClick={handleGetStartedClick}>
          Get Started
        </button>
      </div>

      <div className={product-list-container ${showProductList ? 'visible' : ''}}>
        {showProductList && <ProductList />}
      </div>
    </div>
  );
}

export default App;
