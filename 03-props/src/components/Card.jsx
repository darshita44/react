import React from 'react'

const Card = (props) => {
    console.log(props);
    console.log(props.user);
    
  return (
    <div>
         <div className="card">
            {/* <h1>darshita maheshwarii</h1> */}
            <h1>{props.user}</h1>
            <h1>{props.age}</h1>
            {/* <img src="https://plus.unsplash.com/premium_photo-1778409605410-10210b8c2dcd?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEwfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D" alt="" /> */}
            <img src={props.img} alt="" />
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure vitae eligendi </p>
            <button>view profile</button>
            </div>
    </div>
  )
}

export default Card
