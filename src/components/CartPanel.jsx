import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Imported useNavigate

export default function CartPanel({ cart, open, onClose, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  
  // 2. Initialize the navigate function
  const navigate = useNavigate(); 

  // 3. Create the handler to close cart AND navigate
  const handleCheckoutClick = () => {
    onClose(); 
    navigate('/payment'); 
  };

  return (
    <>
      <div className={`cart-overlay${open ? ' open' : ''}`} onClick={onClose} />
      <div className={`cart-panel${open ? ' open' : ''}`}>
        <div className="cart-panel-header">
          <h3>Your Bag</h3>
          <button className="nav-icon-btn" onClick={onClose} aria-label="Close cart">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="cart-panel-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <i className="bi bi-bag"></i>
              <p
                style={{
                  color: 'var(--mid-grey)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.85rem',
                  letterSpacing: '0.1em',
                }}
              >
                Your bag is empty
              </p>
              <button
                className="btn-aura light"
                style={{ marginTop: '24px' }}
                onClick={onClose}
              >
                <span>Continue Shopping</span>
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} />
                <div style={{ flex: 1 }}>
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-meta">
                    {item.brand} &nbsp;·&nbsp; Qty: {item.qty}
                  </p>
                  <p className="cart-item-price">${item.price}</p>
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => onRemove(item.id)}
                  aria-label="Remove item"
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-panel-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              className="btn-aura w-100 py-3"
              style={{ justifyContent: 'center' }}
              onClick={handleCheckoutClick} // 4. Attached the handler here!
            >
              <span>Proceed to Checkout</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
}