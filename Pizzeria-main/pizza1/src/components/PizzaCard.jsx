import React from 'react';

const PizzaCard = ({ pizza, onAddToCart }) => {
  return (
    <div className="card shadow-sm h-100 p-3">
      {/* 🍕 Pizza Image */}
      {pizza.image && (
        <img
          src={pizza.image}
          alt={pizza.name}
          className="card-img-top rounded mb-3"
          style={{ height: '180px', objectFit: 'cover' }}
        />
      )}

      {/* 🧾 Pizza Details */}
      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h4 className="card-title text-primary">{pizza.name}</h4>

          {/* 🔖 Category and Spicy
          <div className="d-flex align-items-center gap-2 mb-2">
            <span className={`badge ${pizza.category === 'Veg' ? 'bg-success' : 'bg-danger'}`}>
              {pizza.category}
            </span>
            <small>{pizza.spicy}</small>
          </div> */}
          <div className="d-flex align-items-center gap-2 mb-2">
  {pizza.isVeg !== undefined && (
    <span className={`badge ${pizza.isVeg ? 'bg-success' : 'bg-danger'}`}>
      {pizza.isVeg ? 'Veg' : 'Non-Veg'}
    </span>
  )}
  {pizza.spice && (
    <span className="text-muted">
      {pizza.spice === 'Low' && '🧀 No Spice'}
      {pizza.spice === 'Medium' && '🌶️ Medium'}
      {pizza.spice === 'High' && '🌶️🌶️ Spicy'}
    </span>
  )}
</div>


          {/* 📝 Description */}
          <p className="small text-muted mb-2">{pizza.description}</p>

          {/* 🧂 Ingredients and Toppings (Optional) */}
          <p className="text-muted small mb-1">
            <strong>Ingredients:</strong> {pizza.ingredients}
          </p>
          <p className="text-muted small mb-0">
            <strong>Toppings:</strong> {pizza.toppings}
          </p>
        </div>

        {/* 💰 Price + Button */}
        <div className="d-flex justify-content-between align-items-center mt-3">
          <h5 className="mb-0 text-success">₹ {pizza.price}</h5>
          <button className="btn btn-warning" onClick={onAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;
