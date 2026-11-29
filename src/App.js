import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Sidebar, Footer } from './components';
import styled from 'styled-components';
import Nav from './components/Navbar';
//about,home,cart,products,singleproducts,checkout,error

import {
  Home,
  Products,
  SingleProducts,
  Cart,
  CheckOut,
  Error,
  About,
  PrivateRoute,
} from './pages/index';

function App() {
  return (
    <Router>
      <Navbar />
      <Sidebar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/products' element={<Products />} />
        <Route path='/product/:id' element={<SingleProducts />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/checkout' element={<CheckOut />} />
        <Route path='*' element={<Error />} />
      </Routes>
    </Router>
  );
}

export default App;
