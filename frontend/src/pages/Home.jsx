import React from 'react'
import Hero from './Hero'
import About from './About';
import Contact from './Contact';
import Projectparent from '../components/projects/Projectparent';

function Home() {
  return (
    <div>
        <Hero/>
        <About/>
        <Projectparent/>
        <Contact/>
        
    </div>
  )
}

export default Home