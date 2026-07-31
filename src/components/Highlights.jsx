import React from 'react';
import { faBolt, faBookOpen, faTags } from '@fortawesome/free-solid-svg-icons';
import Highlight from './ui/highlight';

const Highlights = () => {
  return (
    <section id="highlights">
      <div className="container">
        <div className="row">
          <h2 className="section__title">
            Why choose <span className="purple">Library</span>
          </h2>

          <div className="highlight__wrapper">
            <Highlight
              icon={faBolt}
              title="Easy and Quick Access"
              para="Get access to the book you purchased online immediately after purchase."
            />
            <Highlight
              icon={faBookOpen}
              title="10,000+ Books"
              para="Library has books in all your favorite categories"
            />
            <Highlight
              icon={faTags}
              title="Affordable Pricing"
              para="Get your hands on popular books for as little as 10$"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;

