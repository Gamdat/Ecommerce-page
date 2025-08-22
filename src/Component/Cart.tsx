import { useState } from "react";



// Define the shape of a cart item

interface CartItem {

  id: number;

  name: string;

  price: number;

  quantity: number;

  image: string;

}



export default function Cart() {

  const [cartItems, setCartItems] = useState<CartItem[]>([]);



  // Example product (in real app this would come from props or API)

  const product = {

    id: 1,

    name: "Fall Limited Edition Sneakers",

    price: 125,

    image: "/images/image-product-1-thumbnail.jpg",

  };



  // Add item to cart

  const addToCart = () => {

    setCartItems((prev) => {

      const existingItem = prev.find((item) => item.id === product.id);



      if (existingItem) {

        // Increase quantity if already in cart

        return prev.map((item) =>

          item.id === product.id

            ? { ...item, quantity: item.quantity + 1 }

            : item

        );

      } else {

        // Add new item

        return [...prev, { ...product, quantity: 1 }];

      }

    });

  };



  // Remove item from cart

  const removeFromCart = (id: number) => {

    setCartItems((prev) => prev.filter((item) => item.id !== id));

  };



  return (

    <div className="cart-container">

      <button onClick={addToCart} className="add-btn">

        Add to Cart

      </button>



      <div className="cart-dropdown">

        <h3>Cart</h3>

        {cartItems.length === 0 ? (

          <p className="empty">Your cart is empty.</p>

        ) : (

          cartItems.map((item) => (

            <div key={item.id} className="cart-item">

              <img src={item.image} alt={item.name} className="cart-thumb" />

              <div>

                <p>{item.name}</p>

                <p>

                  ${item.price} x {item.quantity}{" "}

                  <b>${item.price * item.quantity}</b>

                </p>

              </div>

              <button onClick={() => removeFromCart(item.id)}>🗑</button>

            </div>

          ))

        )}

      </div>

    </div>

  );

} 

