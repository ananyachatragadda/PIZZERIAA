import React from 'react';

const HomePage = () => {
  return (
    <div className="container mt-5">

      {/* Welcome Section */}
      <h1 className="text-center fw-bold mb-4" style={{ fontSize: '3.5rem', color: '#d9230f' }}>
        Welcome to <span className="text-warning">PIZZERIA</span>
      </h1>
      <p className="text-center mb-5" style={{ fontSize: '1.3rem', lineHeight: '2', maxWidth: '900px', marginInline: 'auto' }}>
        At Pizzeria, every pizza is more than just food — it's a celebration. We craft each pizza with
        passion, tradition, and the freshest ingredients, delivering a slice of joy to your table.
      </p>

      {/* Ingredients Section */}
      <section className="row align-items-center mb-5">
        <div className="col-md-6 text-center mb-3 mb-md-0">
          <img
            src="/images/chefs/ingredients.jpg"
            alt="Fresh Ingredients"
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-md-6">
          <h2 className="text-success mb-3" style={{ fontSize: '2rem' }}>Our Ingredients</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            We believe great pizza starts with great ingredients. From sun‑ripened tomatoes to hand‑stretched
            dough and Michigan basil, everything we use is carefully sourced for peak freshness. Our secret
            family‑recipe sauce is slow‑cooked in small batches, and our cheeses are imported from the finest
            creameries. Taste the difference in every bite.
          </p>
        </div>
      </section>

      {/* Chefs Section */}
      <section className="row align-items-center mb-5">
        <div className="col-md-6 order-md-2 text-center mb-3 mb-md-0">
          <img
            src="/images/chefs/chefs.avif"
            alt="Our Expert Chefs"
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-md-6 order-md-1">
          <h2 className="text-warning mb-3" style={{ fontSize: '2rem' }}>Meet Our Chefs</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
            Every masterpiece needs a master. Our chefs bring decades of culinary expertise, creativity, and
            heart into our kitchen. They don’t just follow recipes—they innovate, infusing each pizza with unique
            flair and unwavering attention to detail. Meet the faces behind your favorite pies.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

