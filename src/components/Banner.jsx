import React from 'react'
import images from '../assets/images.js'
import { Camera } from 'lucide-react'

const Banner = () => {
  return (
    <div className='flex justify-center'>
      <img src={images.banner} className='w-full' alt="" />
    </div>
  )
}

export default Banner
