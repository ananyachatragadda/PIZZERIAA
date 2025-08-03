const CartCard = ({ pizza, removeButton, IncButton, DecButton }) => {
    return (
      <div>
        <div className='card p-2 mt-2'>
          <div className="d-flex align-items-center flex-wrap">
            <img src={pizza.image} className="col-md-2" alt={pizza.name} style={{ width: '21%' }} />
            <h1 className="p-2 col-md-3" style={{ marginTop: '10%' }}>{pizza.name}</h1>
            <button
              className={pizza.type === 'veg' ? 'btn btn-success' : 'btn btn-danger'}
              style={{ height: '40px', marginTop: '11.5%', marginLeft: '10px' }}
            ></button>
            <h1 className="p-2 col-md-2" style={{ marginTop: '10%', marginLeft: '20px' }}>₹{pizza.price}</h1>
            <button
              className={`btn btn-secondary p-2 fs-5 ${pizza.quantity === 1 ? 'disabled' : ""}`}
              style={{ height: '40px', marginTop: '11.5%', marginLeft: '10px' }}
              onClick={DecButton}
            >
              <strong>-</strong>
            </button>
            <h1 className="p-2" style={{ marginTop: '10%' }}>{pizza.quantity}</h1>
            <button
              className="btn btn-secondary p-2 fs-5"
              style={{ height: '40px', marginTop: '11.5%', marginLeft: '10px' }}
              onClick={IncButton}
            >
              <strong>+</strong>
            </button>
            <button
              className="btn btn-danger"
              style={{ height: '40px', marginTop: '11.5%', marginLeft: '10px' }}
              onClick={removeButton}
            >
              <strong>Remove</strong>
            </button>
            <div className="ms-3 mt-2">
              <h5>Total: ₹{pizza.price * pizza.quantity}</h5>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default CartCard;
  




