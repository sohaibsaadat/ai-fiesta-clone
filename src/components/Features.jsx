import Heading from './Heading'
import React from 'react'
import Paragraph from './Paragraph'
import images from '../assets/images.js'
import { Check, GalleryThumbnails, GalleryVerticalIcon, Image, PersonStanding, PictureInPicture, SwitchCamera, ToggleLeftIcon, ToggleRight } from 'lucide-react'
import OverlapSection from './OverlapSection.jsx'
const Features = () => {
  return (
    <div className='lg:px-25 flex flex-col justify-center'>  
      <div className='flex flex-col justify-center items-center gap-5'>
        <div className='flex flex-col justify-center items-center'>

        <Heading  Text="One Window. Six Perspectives."/>
        <Heading  Text="Achieve Optimal Efficiency."/>
        </div>
        <Paragraph className="" ParaText="Every feature is designed to amplify your AI-powered productivity"/>
      </div>
      <div className='relative  '>

{/* container 1 */}
<OverlapSection index={1}>

<div class="bg-ai1   h-fit z-10 overflow-hidden lg:flex-row flex-col    flex  border border-gray-300 rounded-2xl  mt-10  ">
    {/* saare ai wala container */}
       <div className='m-10 p-2 justify-evenly w-[80%]  flex flex-col   '> 
                <div className='flex h-fit w-fit'>
          {/* particular ai wala container */}    
          <div className='ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex  rounded-4xl p-1 justify-center  ' >
<img src={images.deepseek} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.chatgpt} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.claude} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.gemni} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.grok} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.perplexity} className='w-7 h-7' alt="" />
          </div>
        </div>

         <div className='h-fit '>
<div className='mt-10 w-[]'>
  <h1 className=' z-50 text-4xl text-white  font-bold'>Compare All Premium AIs at Once</h1>
  <Paragraph ParaText="Free AI models often deliver restricted and inferior answers. With AI Fiesta, you get access to multiple top‑tier premium models, all in one place. Compare their responses side‑by‑side to experience faster, smarter, and most accurate answers." />
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Save hours of manual comparison</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Customize your AI team instantly
</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-400 h-fit  p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Never miss the most accurate answer again</p>
</div>
        </div>
        


       </div>
       <div className='flex lg:mt-20 mt-0  relative min-w-[400px] lg:pl-4 border-gray-400 w-full rounded-4xl  border-8   bg-gray-500   '>
          <video className=' rounded-4xl lg:absolute object-cover   w-full h-full       ' autoPlay muted loop src={images.video}></video>              
          
        </div>
 </div>
</OverlapSection>
<OverlapSection index={2}>

<div class="bg-ai2   h-fit z-10 overflow-hidden lg:flex-row flex-col    flex  border border-gray-300 rounded-2xl  mt-10  ">
    {/* saare ai wala container */}
       <div className='m-10 p-2 justify-evenly w-[80%]  flex flex-col   '> 
                <div className='flex h-fit w-fit'>
          {/* particular ai wala container */}    
          <div className='ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex  rounded-4xl p-1 justify-center  ' >
<img src={images.deepseek} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.chatgpt} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.claude} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.gemni} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.grok} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.perplexity} className='w-7 h-7' alt="" />
          </div>
        </div>

         <div className='h-fit '>
<div className='mt-10 w-[]'>
  <h1 className=' z-50 text-4xl text-white  font-bold'>Compare All Premium AIs at Once</h1>
  <Paragraph ParaText="Free AI models often deliver restricted and inferior answers. With AI Fiesta, you get access to multiple top‑tier premium models, all in one place. Compare their responses side‑by‑side to experience faster, smarter, and most accurate answers." />
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Save hours of manual comparison</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Customize your AI team instantly
</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-400 h-fit  p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Never miss the most accurate answer again</p>
</div>
        </div>
        


       </div>
       <div className='flex lg:mt-20 mt-0  relative min-w-[400px] lg:pl-4 border-gray-400 w-full rounded-4xl  border-8   bg-gray-500   '>
          <video className=' rounded-4xl lg:absolute object-cover   w-full h-full       ' autoPlay muted loop src={images.video}></video>              
          
        </div>
 </div>
</OverlapSection>
<OverlapSection index={3}>

<div class="bg-ai3   h-fit z-10 overflow-hidden lg:flex-row flex-col    flex  border border-gray-300 rounded-2xl  mt-10  ">
    {/* saare ai wala container */}
       <div className='m-10 p-2 justify-evenly w-[80%]  flex flex-col   '> 
                <div className='flex h-fit w-fit'>
          {/* particular ai wala container */}    
          <div className='ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex  rounded-4xl p-1 justify-center  ' >
<img src={images.deepseek} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.chatgpt} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.claude} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.gemni} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.grok} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.perplexity} className='w-7 h-7' alt="" />
          </div>
        </div>

         <div className='h-fit '>
<div className='mt-10 w-[]'>
  <h1 className=' z-50 text-4xl text-white  font-bold'>Compare All Premium AIs at Once</h1>
  <Paragraph ParaText="Free AI models often deliver restricted and inferior answers. With AI Fiesta, you get access to multiple top‑tier premium models, all in one place. Compare their responses side‑by‑side to experience faster, smarter, and most accurate answers." />
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Save hours of manual comparison</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Customize your AI team instantly
</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-400 h-fit  p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Never miss the most accurate answer again</p>
</div>
        </div>
        


       </div>
       <div className='flex lg:mt-20 mt-0  relative min-w-[400px] lg:pl-4 border-gray-400 w-full rounded-4xl  border-8   bg-gray-500   '>
          <video className=' rounded-4xl lg:absolute object-cover   w-full h-full       ' autoPlay muted loop src={images.video}></video>              
          
        </div>
 </div>
</OverlapSection>
<OverlapSection index={4}>

<div class="bg-ai4   h-fit z-10 overflow-hidden lg:flex-row flex-col    flex  border border-gray-300 rounded-2xl  mt-10  ">
    {/* saare ai wala container */}
       <div className='m-10 p-2 justify-evenly w-[80%]  flex flex-col   '> 
                <div className='flex h-fit w-fit'>
          {/* particular ai wala container */}    
          <div className='ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex  rounded-4xl p-1 justify-center  ' >
<img src={images.deepseek} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.chatgpt} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.claude} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.gemni} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.grok} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.perplexity} className='w-7 h-7' alt="" />
          </div>
        </div>

         <div className='h-fit '>
<div className='mt-10 w-[]'>
  <h1 className=' z-50 text-4xl text-white  font-bold'>Compare All Premium AIs at Once</h1>
  <Paragraph ParaText="Free AI models often deliver restricted and inferior answers. With AI Fiesta, you get access to multiple top‑tier premium models, all in one place. Compare their responses side‑by‑side to experience faster, smarter, and most accurate answers." />
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Save hours of manual comparison</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Customize your AI team instantly
</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-400 h-fit  p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Never miss the most accurate answer again</p>
</div>
        </div>
        


       </div>
       <div className='flex lg:mt-20 mt-0  relative min-w-[400px] lg:pl-4 border-gray-400 w-full rounded-4xl  border-8   bg-gray-500   '>
          <video className=' rounded-4xl lg:absolute object-cover   w-full h-full       ' autoPlay muted loop src={images.video}></video>              
          
        </div>
 </div>
</OverlapSection>
<OverlapSection index={5}>

<div class="bg-ai5   h-fit z-10 overflow-hidden lg:flex-row flex-col    flex  border border-gray-300 rounded-2xl  mt-10  ">
    {/* saare ai wala container */}
       <div className='m-10 p-2 justify-evenly w-[80%]  flex flex-col   '> 
                <div className='flex h-fit w-fit'>
          {/* particular ai wala container */}    
          <div className='ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex  rounded-4xl p-1 justify-center  ' >
<img src={images.deepseek} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.chatgpt} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.claude} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.gemni} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.grok} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.perplexity} className='w-7 h-7' alt="" />
          </div>
        </div>

         <div className='h-fit '>
<div className='mt-10 w-[]'>
  <h1 className=' z-50 text-4xl text-white  font-bold'>Compare All Premium AIs at Once</h1>
  <Paragraph ParaText="Free AI models often deliver restricted and inferior answers. With AI Fiesta, you get access to multiple top‑tier premium models, all in one place. Compare their responses side‑by‑side to experience faster, smarter, and most accurate answers." />
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Save hours of manual comparison</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Customize your AI team instantly
</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-400 h-fit  p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Never miss the most accurate answer again</p>
</div>
        </div>
        


       </div>
       <div className='flex lg:mt-20 mt-0  relative min-w-[400px] lg:pl-4 border-gray-400 w-full rounded-4xl  border-8   bg-gray-500   '>
          <video className=' rounded-4xl lg:absolute object-cover   w-full h-full       ' autoPlay muted loop src={images.video}></video>              
          
        </div>
 </div>
</OverlapSection>
<OverlapSection index={6}>

<div class="bg-ai6   h-fit z-10 overflow-hidden lg:flex-row flex-col    flex  border border-gray-300 rounded-2xl  mt-10  ">
    {/* saare ai wala container */}
       <div className=' p-2 md:items-start items-center justify-evenly  md:m-10 m-5 w-[80%]  flex flex-col   '> 
                <div className='flex h-fit w-fit'>
          {/* particular ai wala container */}    
          <div className='ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex  rounded-4xl p-1 justify-center  ' >
<img src={images.deepseek} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.chatgpt} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.claude} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.gemni} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.grok} className='w-7 h-7' alt="" />
          </div>
          <div className='-ml-3 ai-div bg-conic-330  border-3 border-gray-300 w-12 h-12 flex items-center rounded-4xl p-1 justify-center  ' >
<img src={images.perplexity} className='w-7 h-7' alt="" />
          </div>
        </div>

         <div className='h-fit '>
<div className='mt-10 w-[]'>
  <h1 className=' z-50 text-4xl md:text-start text-center text-white  font-bold'>Compare All Premium AIs at Once</h1>
  <Paragraph ParaText="Free AI models often deliver restricted and inferior answers. With AI Fiesta, you get access to multiple top‑tier premium models, all in one place. Compare their responses side‑by‑side to experience faster, smarter, and most accurate answers." />
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Save hours of manual comparison</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-300  h-fit p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Customize your AI team instantly
</p>
</div>
<div className='flex gap-5 mt-5'>
  <div className='bg-[#61576B] border border-gray-400 h-fit  p-1 rounded-3xl flex justify-center items-center text-center w-fit  '> <Check className='text-white w-4 h-4'/> </div>
<p className='text-lg   text-white'>Never miss the most accurate answer again</p>
</div>
        </div>
        


       </div>
       <div className='flex lg:mt-20 mt-0  relative min-w-[400px] lg:pl-4 border-gray-400 w-full rounded-4xl  border-8   bg-gray-500   '>
          <video className=' rounded-4xl lg:absolute object-cover   w-full h-full       ' autoPlay muted loop src={images.video}></video>              
          
        </div>
 </div>
</OverlapSection>
 {/* container2 */}
      </div>


        </div>
  )
}

export default Features
