import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400',
        cost: 25,
        description: 'A beautiful and easy-care indoor plant.'
      },
      {
        name: 'Peace Lily',
        image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400',
        cost: 30,
        description: 'An elegant plant with beautiful green leaves.'
      },
      {
        name: 'Spider Plant',
        image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400',
        cost: 20,
        description: 'A popular indoor plant for any home.'
      },
      {
        name: 'Areca Palm',
        image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=400',
        cost: 45,
        description: 'A tropical plant with graceful leaves.'
      },
      {
        name: 'Rubber Plant',
        image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400',
        cost: 35,
        description: 'A stylish plant with glossy leaves.'
      },
      {
        name: 'Boston Fern',
        image: 'https://images.unsplash.com/photo-1597055181300-e3633a9171a1?w=400',
        cost: 28,
        description: 'A lush green plant for indoor spaces.'
      }
    ]
  },
  {
    category: 'Succulent Plants',
    plants: [
      {
        name: 'Aloe Vera',
        image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400',
        cost: 18,
        description: 'A popular succulent with thick leaves.'
      },
      {
        name: 'Echeveria',
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400',
        cost: 15,
        description: 'A lovely rosette-shaped succulent.'
      },
      {
        name: 'Jade Plant',
        image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400',
        cost: 22,
        description: 'A charming succulent for your desk.'
      },
      {
        name: 'Haworthia',
        image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400',
        cost: 17,
        description: 'A compact succulent with unique leaves.'
      },
      {
        name: 'Burros Tail',
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400',
        cost: 24,
        description: 'A trailing succulent with plump leaves.'
      },
      {
        name: 'Zebra Plant',
        image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400',
        cost: 20,
        description: 'A decorative succulent with patterned leaves.'
      }
    ]
  },
  {
    category: 'Flowering Plants',
    plants: [
      {
        name: 'Orchid',
        image: 'https://images.unsplash.com/photo-1566907225472-514a4b7e7f7c?w=400',
        cost: 40,
        description: 'An elegant flowering plant.'
      },
      {
        name: 'Anthurium',
        image: 'https://images.unsplash.com/photo-1597055181300-e3633a9171a1?w=400',
        cost: 38,
        description: 'A tropical plant with colorful flowers.'
      },
      {
        name: 'African Violet',
        image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400',
        cost: 26,
        description: 'A lovely plant with delicate flowers.'
      },
      {
        name: 'Begonia',
        image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400',
        cost: 29,
        description: 'A colorful flowering houseplant.'
      },
      {
        name: 'Kalanchoe',
        image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400',
        cost: 23,
        description: 'A cheerful plant with bright flowers.'
      },
      {
        name: 'Bromeliad',
        image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400',
        cost: 33,
        description: 'A tropical plant with striking colors.'
      }
    ]
  }
];

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart.items);

  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  useEffect(() => {
    const addedItems = {};

    cartItems.forEach(item => {
      addedItems[item.name] = true;
    });

    setAddedToCart(addedItems);
  }, [cartItems]);

  const calculateTotalQuantity = () => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart(prev => ({
      ...prev,
      [plant.name]: true
    }));
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handlePlantsClick = () => {
    setShowCart(false);
  };

  const handleHomeClick = () => {
    setShowCart(false);

    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div className="product-list-page">

      <nav className="navbar">
        <button onClick={handleHomeClick}>
          Paradise Nursery
        </button>

        <div className="nav-links">
          <button onClick={handleHomeClick}>Home</button>
          <button onClick={handlePlantsClick}>Plants</button>
          <button onClick={handleCartClick}>
            🛒 Cart
            <span className="cart_quantity_count">
              {calculateTotalQuantity()}
            </span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-list-container">
          <h1>Our Houseplants</h1>

          {plantsArray.map((category) => (
            <section key={category.category}>
              <h2>{category.category}</h2>

              <div className="product-list">
                {category.plants.map((plant) => (
                  <div className="plant-card" key={plant.name}>
                    <img
                      src={plant.image}
                      alt={plant.name}
                    />

                    <h3>{plant.name}</h3>

                    <p>{plant.description}</p>

                    <p className="plant-price">
                      ${plant.cost}
                    </p>

                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name]
                        ? 'Added to Cart'
                        : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem
          onContinueShopping={handleContinueShopping}
        />
      )}

    </div>
  );
}

export default ProductList;
