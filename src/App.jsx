import { useState } from 'react'
import './App.css'
import Navbar from './componentes/Navbar'
import Hero from './componentes/Hero'
import { links } from './data/links'

function App() {
  

  return (
    <>
      <Navbar logo="Lumière" links={links} />

      <Hero />
    </>
  )
}

export default App
