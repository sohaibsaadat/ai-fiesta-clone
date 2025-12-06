import React from 'react'

const Heading = ({Text}) => {
  return (
    <div>
      <p className='sm:text-4xl lg:text-5xl text-3xl text-center text-white  font-bold'>{Text}</p>
    </div>
  )
}

export default Heading
