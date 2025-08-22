import Navbar from "./Component/Navbar";
import ProductGallery from "./Component/ProductGallery";
import Cart from "./Component/Cart";
import ProductPage from "./pages/ProductPage"

export default function App() {
  return(
    <div>
      <Navbar/>
      <main>
        <ProductGallery/>
        <ProductPage
        onAddToCart={(id, qty) => {
          console.log("Add to cart clicked:", id, qty);
        }}
        />
        <Cart/>
    </main>
    </div>
  );
}