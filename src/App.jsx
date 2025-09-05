import React, { Profiler } from 'react'
import Feed from './Components/Feed'
import Jobs from './Components/Orders'
import Profile from './Components/Profile'
import {Routes , Route } from "react-router-dom";
import Navbar from './Components/Navbar';
import Orders from './Components/Orders';

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Feed/>}></Route>
        <Route path="/orders" element={<Orders/>}></Route>
        <Route path="/about" element={<Profile/>}></Route>

      </Routes>

  

  
    </div>
  )
}

export default App
