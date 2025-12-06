import React from 'react'
import Banner from './components/Banner'
import Navbar from './components/Navbar'
import images from './assets/images'
import { Camera } from 'lucide-react'
import Hero from './components/Hero'
import Features from './components/Features'
import Pricing from './components/Pricing'
import AiChar from './components/AiChar'
import VideoInfo from './components/VideoInfo'
import FAQs from './components/FAQs'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className=' w-full  h-auto bg-black'>
      <div className='  '>
     <Banner/>
     <div className='relative  '>

     <div style={{ backgroundImage: `url(${images.backgroundMath})` }} className='bg-cover opacity-5 absolute  w-full h-full'>

           </div>
<div>
  
</div>
     <Navbar/>
     <Hero/>
          </div>

      </div>
     <Features/>
<Pricing/>
<AiChar/>
<VideoInfo/>
<FAQs/>
<Footer/>
    </div>
  )
}

export default App
