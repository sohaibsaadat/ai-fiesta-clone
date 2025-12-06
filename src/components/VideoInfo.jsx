import React from 'react'
import Heading from './Heading'
import Paragraph from './Paragraph'
import images from '../assets/images'
import { AlertTriangle, ArrowBigRight, Check, CheckIcon, Cross, FileWarning, Info, X } from 'lucide-react'

const VideoInfo = () => {
  return (
    <div className='mt-15 lg:px-20 px-5 relative'>
      <div className='flex flex-col  gap-4'>

        <Heading Text="Watch AI Fiesta Catch What Others Miss"/>
        <Paragraph ParaText="Real questions. Real answers. See which AI gets it right."/>
      </div>
      <div className='flex lg:flex-row flex-col justify-center gap-10 items-center mt-5'>

<div className='lg:w-1/2 w-full'>

  <img className='  w-[60%] absolute  inset-0 blur-2xl opacity-20     rounded-2xl' src={images.bigrectangleback} alt="" />
<div className=' relative   p-2 rounded-2xl border-gray-300 brelative glassy3       w-full'>
  <iframe className='rounded-2xl w-full h-100'  src="https://www.youtube.com/embed/-NG602qUUK0?si=y_GuZDoLERwEkffx" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

</div>

<div className='md:w-1/2 w-full  flex flex-col justify-center items-center  gap-5'>

<h1 className='text-white md:text-2xl text-xl font-semibold'>
  The Results Will Suprise You.
</h1>

<div className='backdrop-blur-lg w-full flex gap-2 bg-green-800/30 border border-white rounded-2xl p-2'>
<div className="backdrop-blur-lg bg-green-800/70 w-fit h-fit p-2 border border-white rounded-4xl">
  <CheckIcon className="text-white" />
</div>
  <div>

    <h1 className='text-lg font-semibold text-green-300'> 2 out of 6 got it right
</h1>
<p className='text-xs text-gray-50'>Gave accurate, actionable answers
</p>
  </div>
</div>
<div className='backdrop-blur-lg w-full flex gap-2 bg-yellow-800/30 border border-white rounded-2xl p-2'>
<div className="backdrop-blur-lg bg-yellow-800/70 w-fit h-fit p-2 border border-white rounded-4xl">
  <AlertTriangle className="text-white" />
</div>
  <div>

    <h1 className='text-lg font-semibold text-yellow-300'> 2 out of 6 got it right
</h1>
<p className='text-xs text-gray-50'>Gave accurate, actionable answers
</p>
  </div>
</div>
<div className='backdrop-blur-lg w-full flex gap-2 bg-red-800/30 border border-white rounded-2xl p-2'>
<div className="backdrop-blur-lg bg-red-800/70 w-fit h-fit p-2 border border-white rounded-4xl">
  <X className="text-white" />
</div>
  <div>

    <h1 className='text-lg font-semibold text-red-300'> 2 out of 6 got it right
</h1>
<p className='text-xs text-gray-50'>Gave accurate, actionable answers
</p>
  </div>
</div>
        <button className="z-50 hover:scale-110 cursor-pointer w-full flex justify-center gap-2 md:text-lg text-xs items-center gradient-background text-white font-bold px-4 py-3 rounded-full transition shadow-lg">
          Get Smarter & More Accurate AI Answers Now
        </button>
<p className='text-gray-300 text-sm font-semibold text-center' > This is why comparing matters — get the full picture every time
</p>
</div>
      </div>

    </div>
  )
}

export default VideoInfo
