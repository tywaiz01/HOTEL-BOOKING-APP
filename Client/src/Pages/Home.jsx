import React from 'react'
import Hero from '../components/Hero.jsx'
import FeaturedDestination from '../components/FeaturedDestination.jsx'
import ExclusiveOffers from '../components/ExclusiveOffers.jsx'
import Testimonials from '../components/Testimonials.jsx'
import NewsLetter from '../components/NewsLetter.jsx'
import RecommendedHotel from '../components/recommendedHotel.jsx'

const Home = () => {
  return (
    <div>
        <Hero />
        <RecommendedHotel />
        <FeaturedDestination />
        <ExclusiveOffers/>
        <Testimonials/>
        <NewsLetter/>
      
    </div>
  )
}

export default Home
