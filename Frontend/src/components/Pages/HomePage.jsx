import React from 'react'
import Navbar from '../Navbar'
import HeroSection from './HeroSection'
import Teacher from './Teacher'
import Card from './Card'
import Footer from '../Footer'

const HomePage = () => {
  return (
    <main>
        <Navbar/>
        <HeroSection/>
        <Teacher/>
        <Card/>
        <Footer/>
    </main>
  )
}

export default HomePage