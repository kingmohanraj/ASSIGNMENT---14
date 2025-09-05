import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='Navbar'>
      <h1>Shopify</h1>

    <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/orders">Products</Link></li>
        <li><Link to="/about">About</Link></li>
    </ul>
    </div>
  )
}

export default Navbar
