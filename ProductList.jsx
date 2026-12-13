import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice';

const plantsArray = [
  { id: 1, name: 'Snake Plant', cost: 15, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6', category: 'Air Purifying Plants' },
  { id: 2, name: 'Spider Plant', cost: 12, image: 'https://images.unsplash.com/photo-1572688484439-68f5e1a5e3a5', category: 'Air Purifying Plants' },
  { id: 3, name: 'Peace Lily', cost: 18, image: 'https://images.unsplash.com/photo-1593691509543-d64b4b8e1e5a', category: 'Flowering Plants' },
  { id: 4, name: 'Rose Plant', cost: 20, image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e', category: 'Flowering Plants' },
  { id: 5, name: 'Aloe Vera', cost: 10, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09', category: 'Low Maintenance Plants' },
  { id: 6, name: 'Cactus', cost: 8, image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115', category: 'Low Maintenance Plants' },
];

function ProductList() {
  const dispatch = useDispatch();
  const [addedToCart, setAddedToCart] = useState({});

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.id]: true }));
  };

  return (
    <div className="product-list">
      <h1>Our Plants</h1>
      <h2>Air Purifying Plants</h2>
      <div>
        {plantsArray.filter(p => p.category === 'Air Purifying Plants').map((plant) => (
          <div key={plant.id}>
            <img src={plant.image} alt={plant.name} width="150" />
            <h3>{plant.name}</h3>
            <p>${plant.cost}</p>
            <button onClick={() => handleAddToCart(plant)} disabled={addedToCart[plant.id]}>
              {addedToCart[plant.id] ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>

      <h2>Flowering Plants</h2>
      <div>
        {plantsArray.filter(p => p.category === 'Flowering Plants').map((plant) => (
          <div key={plant.id}>
            <img src={plant.image} alt={plant.name} width="150" />
            <h3>{plant.name}</h3>
            <p>${plant.cost}</p>
            <button onClick={() => handleAddToCart(plant)} disabled={addedToCart[plant.id]}>
              {addedToCart[plant.id] ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>

      <h2>Low Maintenance Plants</h2>
      <div>
        {plantsArray.filter(p => p.category === 'Low Maintenance Plants').map((plant) => (
          <div key={plant.id}>
            <img src={plant.image} alt={plant.name} width="150" />
            <h3>{plant.name}</h3>
            <p>${plant.cost}</p>
            <button onClick={() => handleAddToCart(plant)} disabled={addedToCart[plant.id]}>
              {addedToCart[plant.id] ? 'Added to Cart' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
