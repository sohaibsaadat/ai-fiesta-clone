import React, { useState } from 'react';
import Heading from './Heading';
import images from '../assets/images';

const Footer = () => {
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  return (
    <div className='relative flex flex-col justify-evenly gap-20 mt-15 overflow-hidden'>
      {/* Background Image - Opacity changes on hover */}
      <img
        className='absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out'
        style={{ opacity: isButtonHovered ? 0.3 : 0.1 }} // Increases from 0.1 → 0.3 on hover
        src={images.footer}
        alt="background"
      />

      {/* Main Content */}
      <div className='relative z-10 w-full flex gap-5 justify-center flex-col items-center px-4'>
        <div className='text-center'>
          <Heading Text="Ready to experience smarter & more " />
          <Heading Text="accurate AI answers?" />
        </div>

        <p className='text-2xl mt-5 text-gray-100 text-center max-w-3xl'>
          Gain an edge with our exclusive Promptbook, designed to provide you with tailored insights and guidance across every industry and subject.
        </p>

        {/* Hover Button */}
        <button
          onMouseEnter={() => setIsButtonHovered(true)}
          onMouseLeave={() => setIsButtonHovered(false)}
          className="relative z-20 hover:scale-110 cursor-pointer w-fit flex justify-center gap-2 text-2xl items-center gradient-background text-white font-bold px-20 py-5 rounded-full transition-all duration-300 shadow-lg"
        >
          Get Started Now
        </button>
      </div>

      {/* Footer Bottom */}
      <div className='relative z-10 flex w-full flex-col items-center gap-4 mt-10 pb-8'>
        <img className='w-80' src={images.logoContainer} alt="Logo" />
        <p className='text-white text-sm'>This webpage is cloned by sohaibsaadat9@gmail.com</p>

        <div className='text-white border-t border-gray-700 pt-4 w-full flex flex-col md:flex-row justify-between items-center text-sm gap-4 px-6'>
          <div className='flex gap-6'>
            <p className='hover:underline cursor-pointer'>Privacy Policy</p>
            <p className='hover:underline cursor-pointer'>Terms and Conditions</p>
          </div>
          <p>© 2025 AI Fiesta. All rights reserved</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;