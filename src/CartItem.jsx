import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();

  const cart = useSelector(state => state.cart.items);

  // Calculate the total cost of one plant
  const calculateTotalCost = (item) => {
    return item.quantity * item.cost;
  };

  // Calculate the total amount of the shopping cart
  const calculateTotalAmount = () => {
    return cart.reduce(
      (total, item) => total + item.quantity * item.cost,
      0
    );
  };

  // Increase plant quantity
  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        name: item.name,
        quantity: item.quantity + 1
      })
    );
  };

  // Decrease plant quantity
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          name: item.name,
          quantity: item.quantity - 1
        })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  // Remove plant from cart
  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Checkout message
  const handleCheckoutShopping = () => {
    alert('Checkout functionality is coming soon!');
  };

  // Return to product listing
  const handleContinueShopping = () => {
    onContinueShopping();
  };

  return (
    <div className="cart-container">

      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <div>
          <p>Your shopping cart is empty.</p>
          <button onClick={handleContinueShopping}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">

            {cart.map((item) => (
              <div className="cart-item" key={item.name}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">

                  <h3 className="cart-item-name">
                    {item.name}
                  </h3>

                  <p className="cart-item-cost">
                    Unit Price: ${item.cost}
                  </p>

                  <div className="quantity-controls">

                    <button
                      onClick={() => handleDecrement(item)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>

                  </div>

                  <p>
                    Total: ${calculateTotalCost(item).toFixed(2)}
                  </p>

                  <button
                    className="cart-item-delete"
                    onClick={() => handleRemove(item)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}

          </div>

          <div className="cart-summary">

            <h2>
              Total Cart Amount: $
              {calculateTotalAmount().toFixed(2)}
            </h2>

            <button
              className="get-started-button1"
              onClick={handleCheckoutShopping}
            >
              Checkout
            </button>

            <button
              className="get-started-button"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default CartItem;
