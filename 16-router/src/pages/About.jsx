import React from 'react'
import {useNavigate} from 'react-router-dom'
const About = () => {
  const navigate= useNavigate()
  const btnClicked =()=>{
   // console.log("button is clicked");
   navigate('/')
  }
  return (
    <div>
      <button onClick={btnClicked}className='bg-purple-500 m-5 px-3 py-2 rounded'>return to home page</button>
    <h1>  about</h1>
    </div>
  )
}

export default About
