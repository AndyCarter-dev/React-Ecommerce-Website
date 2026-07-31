import Nav from './components/Nav';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faBars, faShoppingCart, faTimes, faBolt, faBookOpen, faTags, faStar } from '@fortawesome/free-solid-svg-icons';
import Footer from './components/Footer';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Books from './pages/Books';
import {books} from './data'
import Bookinfo from './pages/Bookinfo';
import Cart from './pages/Cart';
import { useState, useEffect } from 'react';

library.add(faBars, faShoppingCart, faTimes, faBolt, faBookOpen, faTags, faStar);

function App() {
  const [cart, setCart] = useState([]);

  function addBooktoCart(book) {
    setCart([...cart, {...book, quantity: 1}])
  }

  function changeQuantity(book, quantity) {
    setCart(cart.map(item => {
     if(item.id === book.id) {
      return{
        ...item, quantity: +quantity,
      }
     }
     else{
      return item 
     }
    }))
  }

  function removeItem(item){
    setCart(cart.filter(book => book.id !== item.id))
  }

  function numberOfItems () {
    let counter = 0; 
    cart.forEach(item => {
      counter += item.quantity
    })
    return counter
  }

  useEffect(() => {
    console.log(cart)
  },[cart])

  // function addToCart(book) {
  //   const dupeitem = cart.find(item => +item.id === +book.id)
  //   if (dupeitem) {
  //     dupeitem.quantity += 1 
  //     setCart(cart.map(item => {
  //       if(item.id === dupeitem.id) {
  //         return{
  //           ...item, 
  //           quantity: item.quantity + 1, 
  //         }
  //       }
  //       else{
  //         return item
  //       }
  //     }))
  //   }
  //   else{
  //     setCart([...cart, {...book, quantity:1}]);
  //   }
   
  //   setCart([...cart, {...book, quantity: 1}])
  // }

  // useEffect (() => {
  //   console.log(cart)
  // }, [cart])


  return (
    <Router>
      <div className="App">
        <Nav numberOfItems={numberOfItems()}/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books books={books}/>} />
          <Route path="/books/:id" element={<Bookinfo books={books} cart={cart} addToCart={addBooktoCart}/>} />
<Route path="/cart" element={<Cart books={books} cart={cart} changeQuantity={changeQuantity} removeItem={removeItem}/>} />
       </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
