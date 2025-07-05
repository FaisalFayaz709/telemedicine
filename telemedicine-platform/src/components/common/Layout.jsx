import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar'; 
import Footer from './Footer';

const Layout = () => {
  return (
    <>
      <Navbar />
      <main className="pt-3">
        <Outlet />
      </main>
      <Footer/>
    </>
  );
};

export default Layout;
