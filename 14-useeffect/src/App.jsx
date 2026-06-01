//  import React from 'react'
// import { useState } from 'react'
// import { useEffect } from 'react'
 
//  const App = () => {

//   const [num, setNum] = useState(0)
//   const [num2, setnum2] = useState(10)
//   useEffect(function(){
//     console.log("use effect is running");
    
//   },[num])
//   // useEffect(function(){
//   //   console.log("use effect is running");
    
//   // })
//    return (
//      <div>
//       <h1>value of num is {num}</h1> <br />
//       <h1>value of num2 is {num2}</h1>
//        <button onClick={()=>{
//         setNum(num+1)
        
//        }} onDoubleClick={()=>{
//           setnum2(num2+10)
//        }}>change num</button>
        
//      </div>
//    )
//  }
 
//  export default App

import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
const App = () => {

  const [a, seta] = useState(0)
  const [b, setb] = useState(0)
  function aChanging(){
   
    console.log("a ki value is changing..");
    
  }
  function bChanging(){
    console.log("b ki value is changing..");
    
  }
  useEffect(function(){
     aChanging();
    console.log("use effect is running...");
    
  },[a])
  useEffect(function(){
     bChanging();
    console.log("use effect is running...");
    
  },[b])
  return (
    <div>
      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
      <button onClick={()=>{
        seta(a+1)
      }}>change a</button>
      <button onClick={()=>{
        setb(b-1)
      }}>change b</button>
    </div>
  )
}

export default App



















 