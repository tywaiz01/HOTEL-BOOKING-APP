import React, { useState, useEffect } from 'react'
import HotelCard from './HotelCard.jsx'
import Title from './Title.jsx'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../connext/AppContext.jsx'

const RecommendedHotel = () => {
  const {rooms ,searchedCities , navigate} = useAppContext()
  const [recommended , setRecommended] = useState([])

  const filterHotels = ()=>{
    const filteredHotels  =  rooms.slice().filter( room => searchedCities.includes(room.hotel.city));
    setRecommended(filteredHotels)
  }
// const filterHotels = () => {
//     console.log("room cities:", rooms.map(r => r.hotel.city));
//     console.log("searchedCities:", searchedCities);
//     const filteredHotels = rooms.slice().filter(room => searchedCities.includes(room.hotel.city));
//     console.log("filteredHotels:", filteredHotels);
//     setRecommended(filteredHotels)
// }

  useEffect(()=>{
        filterHotels()
  }, [rooms , searchedCities])
    
// useEffect(() => {
//     console.log("searchedCities:", searchedCities);
//     console.log("rooms:", rooms);
//     filterHotels()
// }, [rooms, searchedCities])



  return recommended.length > 0 && (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>
        <Title title='Recommended Hotels' subtitle="Explore our handpicked selection of the world's most sought-after hotel destinations where luxury meets unforgettable experiences'"/>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20'>
        {recommended.slice(0,4).map((room , index)=>(
            <HotelCard key={room.id} room={room} index={index}/>
        ))}
      </div>

      <button onClick={()=>{navigate('/rooms'); scrollTo(0,0)}} className='my-16 px-4 text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-50 transition-all cursor-pointer'>View All Destinations</button>
    </div>
  )
}

export default RecommendedHotel ;


