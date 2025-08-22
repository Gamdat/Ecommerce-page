import { useState } from "react";

export default function Navbar() {

  // State for opening/closing the mobile menu

  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);


  return (

    <nav className="navbar">

      {/* Left side: Logo + Menu */}

      <div className="navbar-left">

        {/* Mobile menu toggle */}

        <button

          className="menu-btn"

          onClick={() => setIsMenuOpen(!isMenuOpen)}

        >

          <img src="/images/icon-menu.svg" alt="menu" />

        </button>



        {/* Logo */}

        <img src="/images/logo.svg" alt="logo" className="logo" />



        {/* Desktop Links */}

        <ul className="nav-links">

          <li>Collections</li>

          <li>Men</li>

          <li>Women</li>

          <li>About</li>

          <li>Contact</li>

        </ul>

      </div>



      {/* Right side: Cart + Profile */}

      <div className="navbar-right">

        <button className="cart-btn">

          <img src="/images/icon-cart.svg" alt="cart" />

        </button>

        <img

          src="/images/image-avatar.png"

          alt="avatar"

          className="avatar"

        />

      </div>



      {/* Mobile Menu Drawer */}

      {isMenuOpen && (

        <div className="mobile-menu">

          <button

            className="close-btn"

            onClick={() => setIsMenuOpen(false)}

          >

            <img src="/images/icon-close.svg" alt="close" />

          </button>

          <ul>

            <li>Collections</li>

            <li>Men</li>

            <li>Women</li>

            <li>About</li>

            <li>Contact</li>

          </ul>

        </div>

      )}

    </nav>

  );

}



