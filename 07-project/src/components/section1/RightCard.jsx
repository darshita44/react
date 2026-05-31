import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full w-80 bg-amber-500 rounded-4xl overflow-hidden relative'>
        <img  className='h-full w-full object-cover'src={props.img}/>
        <RightCardContent tag={props.tag}/>
      
    </div>
  )
}

export default RightCard
