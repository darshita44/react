import React from 'react'
import RightCard from './RightCard'

const RightC = (props) => {
  return (
    <div className='h-full flex  overflow-x-auto flex-nowrap gap-10 p-6 w-2/3'>
     
     
    {props.users.map((elem)=>{
        return <RightCard img={elem.img} tag={elem.tag}/>
    })}
    </div>
  )
}

export default RightC
