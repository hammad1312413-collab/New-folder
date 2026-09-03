import React from 'react'
import Leftnavbar from './leftnavbar'
import Rightnavbar from './rightnavbar'
const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-6 px-15'>
      <Leftnavbar />
      <Rightnavbar />
    </div>
  )
}

export default Navbar
