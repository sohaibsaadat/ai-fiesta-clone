import React, { useState } from 'react'
import Heading from './Heading'
import images from '../assets/images.js'
import { ArrowBigRight, Check, CheckCheck, Cross, X } from 'lucide-react'

const Pricing = () => {
  const [value,setValue] =useState('')
  const [selected,setSelected]=useState(null)
  const handleCardClick= (cardId, cardValue) => {
    setValue(cardValue)
    setSelected(cardId)
  }

    const handleChange = (e) => {
    const v = e.target.value;
    setValue(v);
    // sync selectedCard with value
    if (v === "monthly") setSelected(1);
    else if (v === "yearly") setSelected(2);
  };

  return (
    <div>
        <div className=' justify-center flex flex-col items-center gap-5 '>

        <div className='text-center mt-20'>
      <Heading Text='Get 6 Premium AI Models '/>
      <Heading Text='for Half the Price of One '/>
        </div>
       
        </div>
{/* -------------------Heading Walaa Section End -------------------- */}

<div className='lg:m-15 m-5 justify-center    flex xl:flex-row flex-col items-center gap-5'>

<div className='glassy flex flex-col gap-5 p-5 w-full xl:w-fit'>
<div>
    <h2 className='text-white font-bold text-lg'>Individual AI Subscriptions</h2>
    <h1 className='text-2xl text-red-400 '> <span className='font-bold'>$110+</span>/Month</h1>
    <p className='text-white'>What you're paying now</p>
</div>
<div className='flex justify-between items-center border-gray-500 border-b p-1'>
    <div className='flex items-center gap-2'><img src={images.chatgpt} className='w-7' alt="" /><h2 className='text-gray-200 text-md'>Chat GPT 5</h2></div><div className='text-red-400 text-xl'>$20/Month</div>

</div>
<div className='flex justify-between  items-center border-gray-500 border-b p-1'>
    <div className='flex items-center gap-2'><img src={images.claude} className='w-7' alt="" /><h2 className='text-gray-200 text-md'>Cluade Sonnet 4</h2></div><div className='text-red-400 text-xl'>$20/Month</div>

</div>
<div className='flex justify-between  items-center border-gray-500 border-b p-1'>
    <div className='flex items-center gap-2'><img src={images.gemni} className='w-7' alt="" /><h2 className='text-gray-200 text-md'>Google Gemni 2.5 Pro</h2></div><div className='text-red-400 text-xl'>$20/Month</div>

</div>
<div className='flex justify-between  items-center border-gray-500 border-b p-1'>
    <div className='flex items-center gap-2'><img src={images.grok} className='w-7' alt="" /><h2 className='text-gray-200 text-md'>Grok 4</h2></div><div className='text-red-400 text-xl'>$20/Month</div>

</div>
<div className='flex justify-between  items-center border-gray-500 border-b p-1'>
    <div className='flex items-center gap-2'><img src={images.perplexity} className='w-7' alt="" /><h2 className='text-gray-200 text-md'>Perplexity Sonnar Pro</h2></div><div className='text-red-400 text-xl'>$20/Month</div>

</div>
<div className='flex gap-2'>
  <div className='bg-[#61576B] border border-red-400 h-fit   p-1 rounded-3xl flex justify-center items-center text-center   '> <X className='text-red-300 font-bold w-5 h-5'/> </div>
  <p className='text-md  text-red-300'>Multiple subscriptions to manage - expensive.
</p>
</div>
<div className='flex gap-2'>
  <div className='bg-[#61576B] border border-red-400  h-fit  p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <X className='text-red-300 font-bold w-5 h-5'/> </div><p className='text-md  text-red-300'>Constant tab switching

</p>
</div>
<div className='flex gap-2'>
  <div className='bg-[#61576B] border border-red-400 h-fit   p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <X className='text-red-300 font-bold w-5 h-5'/> </div><p className='text-md  text-red-300'>No comparison features
</p>
</div>

</div>


{/* --------------------------Second ------------------ */}
<div className='relative flex items-center     justify-center'>
  <img className='w-25 z-10 blur-xl' src={images.curlyCircle} alt="" />
  <div className='  inset-0 top-3 left-2  z-50 absolute vs w-fit font-bold h-fit text-[#979797]  p-4 text-4xl'>VS</div>
</div>
{/* --------------------------Third ------------------ */}

<div className='glassy3  w-full xl:w-fit  justify-center border border-gray-500  active:border-green-500 cursor-pointer lg:p-10 p-5 flex flex-col  gap-10'>
<img className='w-50' src={images.logoContainer} alt="" />
<div className='flex lg:flex-row flex-col  justify-between gap-5'>
  <div               onClick={() => handleCardClick(1, "monthly")}

 className={`glassyPrice justify-between ${selected===1? 'border-green-400 border-2':'border-gray-300'}  gap-10 w-full xl:w-fit p-4 flex `}>
    <div className='flex flex-col gap-3'>
    <div className='flex items-center'>
<h1 className='text-4xl font-bold text-white'>$12</h1><h2 className='text-white text-2xl'>/Month</h2>
    </div>
    
   <p className='text-white'>Monthly</p> 

    </div>
    <input className='w-5' type='radio' name='myRadio' value='monthly' checked={value === 'monthly'} onChange={handleChange}></input>
  </div>
  <div            onClick={() => handleCardClick(2, "yearly")}

 className={`rounded-2xl justify-between yearly ${selected ===2 ? 'border-green-400 border-2':'border-gray-300'}  gap-10 w-full xl:w-fit p-4 flex `}>
    <div className='flex flex-col gap-3'>
      <div className='  bg-white text-black rounded-2xl text-center'>Black Friday Sale </div>

    <div className='flex gap-2 items-center'>
<h1 className='text-2xl line-through   font-bold text-gray-300'>$144</h1> <h1 className='text-4xl    font-bold text-white'>$99</h1><h2 className='text-white text-2xl'>/Month</h2>
    </div>
    
   <p className='text-white font-semibold'>Yearly (Save 32%)</p> 
<div className='glassy text-white  text-center'>+ Quaterly Webinar Access </div>
    </div>
    <input className='w-5' type='radio' name='myRadio' value='yearly' checked={value === 'yearly' }onChange={handleChange}></input>
  </div>
</div>
<div className='w-full flex justify-center'>

<div className="relative text-white uppercase bg-black w-fit p-2 border border-gray-50 rounded-bl-2xl rounded-tr-2xl overflow-hidden">
  🎁Ultimate PromptBook & Community Access

  {/* Shimmer Overlay */}
  <div className="absolute inset-0 shimmer"></div>
</div>
</div>

<div className='gap-2 flex flex-col'>
<div className='flex items-center gap-2 border-b p-2 border-b-gray-100 '>
  <div className='bg-green-300  h-fit  border-green-400    p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <CheckCheck className='text-black font-bold w-5 h-5'/> </div><p className='text-lg  text-gray-300 font-semibold'>All premium AI models & Super Fiesta
</p>
</div>
<div className='flex items-center gap-2 border-b p-2 border-b-gray-100 '>
  <div className='bg-green-300  h-fit  border-green-400    p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <CheckCheck className='text-black font-bold w-5 h-5'/> </div><p className='text-lg  text-gray-300 font-semibold'>Side-by-side comparison
</p>
</div>
<div className='flex items-center gap-2 border-b p-2 border-b-gray-100 '>
  <div className='bg-green-300 h-fit   border-green-400    p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <CheckCheck className='text-black font-bold w-5 h-5'/> </div><p className='text-lg  text-gray-300 font-semibold'>3 million tokens/month (Premium models count as 4×)
</p>
</div>
<div className='flex items-center gap-2 border-b p-2 border-b-gray-100 '>
  <div className='bg-green-300  h-fit  border-green-400    p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <CheckCheck className='text-black font-bold w-5 h-5'/> </div><p className='text-lg  text-gray-300 font-semibold'>Instant prompt enhancement
</p>
</div>
<div className='flex items-center gap-2 border-b p-2 border-b-gray-100 '>
  <div className='bg-green-300   h-fit border-green-400    p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <CheckCheck className='text-black font-bold w-5 h-5'/> </div><p className='text-lg  text-gray-300 font-semibold'>Image generation & Audio transcription

</p>
</div>
<div className='flex items-center gap-2 border-b p-2 border-b-gray-100 '>
  <div className='bg-green-300   h-fit border-green-400    p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <CheckCheck className='text-black font-bold w-5 h-5'/> </div><p className='text-lg  text-gray-300 font-semibold'>Avatars - your personalised expert team
</p>
</div>

</div>
        <button className="z-50 hover:scale-110 cursor-pointer w-full flex justify-center gap-2 text-xl items-center gradient-background text-white font-bold px-6 py-3 rounded-full transition shadow-lg">
          Get Started Now<ArrowBigRight/>
        </button>

</div>

</div>
    </div>
  )
}

export default Pricing
