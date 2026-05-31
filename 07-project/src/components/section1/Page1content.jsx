import React from 'react'
import LeftContent from './LeftContent'
import RightC from './RightC'
 

const Page1content = (props) => {
  return (
    <div className='pb-10 pt-6 flex justify-between gap-10 h-[90vh]  px-18 '>
      <LeftContent/>
      <RightC users={props.users}/>
    </div>
  )
}

export default Page1content
