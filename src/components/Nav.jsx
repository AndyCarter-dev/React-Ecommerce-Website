import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import LibraryLogo from '../assets/Library.svg';

const Nav = ({numberOfItems}) => {
  function openMenu() {
    document.body.classList.add("menu--open");
  }

  function closeMenu() {
    document.body.classList.remove("menu--open");
  }

  return (
    <nav>
      <div className="nav__container">
        <Link to="/">
          <img src={LibraryLogo} alt="Library Logo" className="logo" />
        </Link>

        <div className="nav__right">
          <ul className="nav__list">
            <li><Link to="/" className="nav__link">Home</Link></li>
            <li><Link to="/books" className="nav__link">Books</Link></li>
          </ul>

          <ul className="nav__list nav__list--cart">
            <li className="nav__icon">
              <Link className="nav__link" to="/cart">
                <FontAwesomeIcon icon={faShoppingCart} />
              </Link>
              {
                numberOfItems > 0 && <span className="cart__length">{numberOfItems}</span>
              }
              
            </li>
          </ul>

          <button className="btn__menu" onClick={openMenu}>
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        <div className="menu__backdrop">
          <button className="btn__menu btn__menu--close" onClick={closeMenu}>
            <FontAwesomeIcon icon={faXmark} />
          </button>
          <ul className="menu__links">
            <li><Link to="/" className="menu__link">Home</Link></li>
            <li><Link to="/books" className="menu__link">Books</Link></li>
            <li><Link to="/cart" className="menu__link">Cart</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav;