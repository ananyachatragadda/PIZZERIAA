import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Chefs = () => {
  const [chefs, setChefs] = useState([]);
  const [selectedChef, setSelectedChef] = useState(localStorage.getItem("selectedChef"));
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:4500/chefs")
      .then(res => {
        if (!res.ok) throw new Error(`Status: ${res.status}`);
        return res.json();
      })
      .then(data => setChefs(data))
      .catch(err => {
        console.error("Failed to fetch chefs:", err.message);
        alert("Failed to fetch the details. Please try again.\nError status: " + err.message);
      });
  }, []);

  const handleSelect = (chefName) => {
    const currentChef = localStorage.getItem("selectedChef");

    if (currentChef === chefName) {
      localStorage.removeItem("selectedChef");
      setSelectedChef(null);
      alert("Chef deselected!");
    } else {
      localStorage.setItem("selectedChef", chefName);
      setSelectedChef(chefName);
      alert(`Chef ${chefName} selected!`);
      navigate("/cart"); // 👈 Redirect to cart after selecting a chef
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 text-danger fw-bold">Our Expert Chefs</h2>
      <div className="row g-4">
        {chefs.map(chef => (
          <div key={chef.id} className="col-md-6 col-lg-3">
            <div className="card h-100 shadow">
              <img
                src={chef.image}
                alt={chef.name}
                className="card-img-top"
                style={{
                  height: "240px",
                  width: "100%",
                  objectFit: "cover",
                  objectPosition: "top",
                  borderTopLeftRadius: "8px",
                  borderTopRightRadius: "8px",
                }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{chef.name}</h5>
                <p className="card-text">{chef.specialty}</p>
                <p className="text-warning fw-bold mb-2">⭐ {chef.rating}</p>
                <button
                  className={`btn ${selectedChef === chef.name ? "btn-success" : "btn-outline-primary"} btn-sm`}
                  onClick={() => handleSelect(chef.name)}
                >
                  {selectedChef === chef.name ? "Selected" : "Select Chef"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chefs;
