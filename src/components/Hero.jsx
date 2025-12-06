import React from 'react'
import images from '../assets/images'
import { Typewriter } from 'react-simple-typewriter'
import { ArrowBigRight } from 'lucide-react'

const Hero = () => {
  return (
    <div className='xl:px-25 px-5 flex lg:flex-row flex-col justify-evenly   py-25'>
       <div className='gap-10 flex lg:items-start items-center lg:text-left text-center flex-col'>
         <div className='relative w-60 border-2 border-orange-300/20 rounded-3xl'>
      <div className=' px-5   flex justify-center  text-white   '>
        <h1 className='py-2 flex justify-center absolute text-md w-full z-30 text-sm font-bold  text-gray-300  '>Built by Y Combinator Alumni</h1>
      </div>
        <div className= 'bg-orange-800 opacity-20 h-9 blur-xs     w-full rounded-3xl'>
        </div>
      </div>
<div className=' items-center flex  gap-15 justify-between  text-white '>
    <div className='flex flex-col gap-4' >
<div className=' lg:items-start items-center  flex flex-col gap-2'>
 <p className='sm:text-5xl text-3xl font-bold'>
  World's Most 
</p>
<p className='sm:text-5xl text-3xl font-bold'>Powerful AIs.</p>
<div className='flex lg:text-start text-center sm:text-5xl text-3xl font-bold gap-4'><p>One</p><p><Typewriter
        words={["Chat", "Subscription"]}
        loop={true}
        typeSpeed={80}
        deleteSpeed={60}
        delaySpeed={1000}
/></p>
</div>
              </div>
<div className=' flex lg:items-start items-center flex-col gap-7'>
<p className='lg:w-[50%] w-[90%] pt-5 font-medium text-gray-300'>Stop juggling tabs and subscriptions - AI Fiesta gives you access to all best-in-class AI models for just $12/month. That's almost half of what you'd pay for a single premium AI chat subscription.
</p>
        <button className="z-50 hover:scale-110 cursor-pointer w-fit flex justify-center gap-2 text-xl items-center gradient-background text-white font-bold px-6 py-3 rounded-full transition shadow-lg">
          Get Started Now<ArrowBigRight/>
        </button>


</div>
    </div>

                
              </div>
       </div>
  
              <div className='relative '>
<img   className='blur-2xl ' src={images.rectangleback} alt="" />
<video className='border-gray-500 border-8 w-full  p-2  rounded-4xl absolute inset-0 top-10  ' autoPlay muted loop src={images.video}></video>              
</div>

    </div>
  )
}

export default Hero
