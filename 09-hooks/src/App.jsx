//  import React from 'react'
// import { useState } from 'react'
 
//  const App = () => {
//   const [num, setNum] = useState(20)
//   const [username, setUsername] = useState("darshita")
//   const [users, setUsers] = useState([10,20,30])
//   function changeNum(){
//     setNum(30)
//     setUsername("aditya")
//     setUsers([1,2,3])
//   }
  
//    return (
//      <div>
//         <h1>value of num is {num} </h1>
//         <h1>value of username is {username} </h1>
//         <h1>value of users is {users} </h1>
//         <button onClick={changeNum}>click to change number</button>
        
//      </div>
//    )
//  }
 
//  export default App
 
// import React from 'react'
// import { useState } from 'react'


// const App = () => {
// const [num, setnum] = useState(0)

//   return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={()=>{setnum(num+1)
//       }}>increase</button>
//       <button onClick={()=>{setnum(num-1)
       
//       }}>decrease</button>
//       <button onClick={()=>{setnum(num+5)}}>increase by 5</button>
//     </div>
//   )
// }

// export default App

import React from 'react'
import { useState } from 'react'
const App = () => {
//const [num, setNum] = useState({user:'darshita',age:20})
  // const [num, setNum] = useState(10)
 // const [num, setnum] = useState([10,20,30])
  const [num, setnum] = useState({user:'darshita',age:20})
  const btnClicked = ()=>{
  //  setNum(20)
    // console.log(num);
    //set num is a asyncronous fumction like value 10 hi print hoga
  
  //   const newNum={...num}
  //    newNum.user="aman"
  //   setNum(newNum)
  //  console.log(newNum);


  //  const newnum=[...num];
  //  newnum.push(45)
  //  setnum(newnum)

  setnum(prev=>({...prev,age:50}))

  
  setnum(prev=>(prev+1))
  setnum(prev=>(prev+1))
  setnum(prev=>(prev+1))
  }
  return (
    <div>
      <h1>{num.user},{num.age}</h1>
    {/* <h1>{num}</h1> */}
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default App























