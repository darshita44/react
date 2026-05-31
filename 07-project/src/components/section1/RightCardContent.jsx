import React from 'react'

const RightCardContent = (props) => {
  return (
    <div>
      <div className='absolute p-6 flex flex-col justify-between top-0 left-0 h-full w-full '><h2 className='bg-white rounded-full font-bold h-12 w-12 flex justify-center items-center'> 1</h2>
        <div><p className='text-white  mb-10text-lg leading-normal '>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, quam?
        </p>
        <div><button className='font-semibold text-white bg-blue-600 px-7 rounded-full text-lg'>  {props.tag}</button></div></div></div>
    </div>
  )
}

export default RightCardContent
