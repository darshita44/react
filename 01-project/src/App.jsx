// function App(){
//   return <h3>hello</h3>
// }
// export default App


//rafce(react arrow function exports components)
import React from 'react'

const App = () => {
  return (
  //we can only return a single thing to ek hi div return hoga but if we want to return multiple div then what we can do is return fragments or make a big div and make sub divs inside
  <>
    <div id='parent'>
      <h1 id='child1'>hello</h1>
      <h2 id='child2'>kaise hoo!!!</h2>
    </div>
    <div id="chacha"></div>
    </>
  )
}

export default App
