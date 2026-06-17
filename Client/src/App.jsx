import React from 'react'
import Navbar from './components/Navbar.jsx'
import { useLocation, Routes , Route } from "react-router-dom"
import Home from './Pages/Home.jsx'
import Footer from './components/Footer.jsx'
import AllRooms from './Pages/AllRooms.jsx'
import RoomDetails from './Pages/RoomDetails.jsx'
import MyBookings from './Pages/MyBookings.jsx'
import HotelReg from './components/HotelReg.jsx'
import Layout from './Pages/HotelOwner/Layout.jsx'
import Dashboard from './Pages/HotelOwner/Dashboard.jsx'
import AddRoom from './Pages/HotelOwner/AddRoom.jsx'
import ListRoom from './Pages/HotelOwner/ListRoom.jsx'
import {Toaster} from "react-hot-toast"
import { useAppContext } from './connext/AppContext.jsx'
import Loader from './components/Loader.jsx'

const App = () => {
  const isOwnerPath = useLocation().pathname.includes("owner");
  const {showHotelReg} = useAppContext();

  return (
    <div>
      <Toaster/>
      {!isOwnerPath && <Navbar />}
      {showHotelReg && <HotelReg/>}
      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element ={<Home/>}/>
          
          <Route path='/rooms' element ={<AllRooms/>}/>
          <Route path='/rooms/:id' element ={<RoomDetails />}/>
           <Route path='/my-bookings' element ={<MyBookings/>}/>
           <Route path='/loader/:nextUrl' element ={<Loader/>}/>
           <Route path='/owner' element ={<Layout/>}>
              <Route index element={<Dashboard/>}/>
              <Route path='add-room' element={<AddRoom/>}/>
              <Route path='list-room' element={<ListRoom/>}/>
           </Route>
        </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App