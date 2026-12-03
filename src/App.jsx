import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';

function ScrollTop(){ const {pathname}=useLocation(); useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[pathname]); return null; }
export default function App(){
 const location=useLocation();
 return <><ScrollTop/><Navbar/><AnimatePresence mode="wait"><Routes location={location} key={location.pathname}>
  <Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/pricing" element={<Pricing/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/faq" element={<FAQ/>}/><Route path="*" element={<Home/>}/>
 </Routes></AnimatePresence><Footer/></>;
}
