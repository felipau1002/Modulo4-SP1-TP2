import { useState } from 'react'
import './App.css'
import Navbar from './componentes/Navbar'
import Hero from './componentes/Hero'
import SeccionCaracteristicas from './componentes/SeccionCaracteristicas'
import { links } from './data/links'
import Footer from './componentes/Footer'

function App() {
  

  return (
    <>
      <Navbar logo="Lumière" links={links} />

      <Hero />

      <SeccionCaracteristicas />

      <Footer />
    </>
  )
}

export default App
