import { useState } from "react";



interface Product {

  id: number;

  name: string;

  description: string;

  price: number;

  discount: number;

  originalPrice: number;

  image: string;

}



interface ProductPageProps {

  onAddToCart: (id: number, quantity: number) => void;

}



const product: Product = {

  id: 1,

  name: "Fall Limited Edition Sneakers",

  description:

    "These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.",

  price: 125.0,

  discount: 50,

  originalPrice: 250.0,

  image: "/images/image-product-1.jpg",

};



export default function ProductPage({ onAddToCart }: ProductPageProps) {

  const [quantity, setQuantity] = useState<number>(1);



  const increaseQty = () => setQuantity((q) => q + 1);

  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));



  return (

    <div className="product-page">

      <h2 className="company">Sneaker Company</h2>

      <h1 className="title">{product.name}</h1>

      <p className="description">{product.description}</p>



      <div className="price-section">

        <div className="current-price">

          ${product.price.toFixed(2)}{" "}

          <span className="discount">{product.discount}%</span>

        </div>

        <div className="original-price">${product.originalPrice.toFixed(2)}</div>

      </div>



      <div className="actions">

        <div className="quantity-control">

          <button onClick={decreaseQty}>-</button>

          <span>{quantity}</span>

          <button onClick={increaseQty}>+</button>

        </div>



        <button

          className="add-btn"

          onClick={() => onAddToCart(product.id, quantity)}

        >

          <img src="/images/icon-cart.svg" alt="cart" />

          Add to cart

        </button>

      </div>

    </div>

  );

}



