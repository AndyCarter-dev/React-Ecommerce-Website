import React from 'react';
import Landingimg from "../assets/Undraw_Books.svg";
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <section id="landing">
      <header>
        <div className="header__container">
            <div className="header__description">
                <h1> Americans most awarded online Library platform</h1>
            <h2>Find your dream book with <span className="purple">Library</span></h2>
            <Link to="/books">
                <button className="btn"> Browse books</button>
            </Link>
            </div>
            <figure className = "header__img--wrapper">
                <img src={Landingimg} alt="Library Header"></img>
            </figure>
        </div>
      </header>
      
      </section>
  );
};

export default Landing;